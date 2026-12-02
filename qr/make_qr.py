from __future__ import annotations

import base64
import json
import math
from pathlib import Path

from playwright.sync_api import sync_playwright
import segno


def _in_finder(r: int, c: int, n: int) -> bool:
    if r < 7 and c < 7:
        return True
    if r < 7 and c >= n - 7:
        return True
    if r >= n - 7 and c < 7:
        return True
    return False


def make_qr(
    url: str,
    logo_path: str,
    out_dir: str,
    primary: str = "#1D3C8E",
    accent: str = "#B91C1C",
) -> dict[str, object]:
    """Tạo mã QR nghệ thuật (SVG + PNG 4000px) dùng mức sửa lỗi H và logo trường."""
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)

    qr = segno.make(url, error="h")
    matrix = qr.matrix
    n = len(matrix)
    qz = 4
    total = n + 2 * qz

    # Giữ diện tích vùng logo <= 16% vùng mã (dưới ngưỡng 20% và bền khi làm mờ/nghiêng 15°)
    logo_side = max(5, int(math.floor(n * 0.38)))
    if (n - logo_side) % 2 != 0:
        logo_side -= 1
    logo_ratio = (logo_side * logo_side) / (n * n)

    pad_modules = 0.6
    clear_start = (n - logo_side) / 2.0 - pad_modules
    clear_end = (n + logo_side) / 2.0 + pad_modules

    logo_bytes = Path(logo_path).read_bytes()
    logo_b64 = base64.b64encode(logo_bytes).decode("ascii")
    suffix = Path(logo_path).suffix.lower().lstrip(".")
    mime = "image/png" if suffix == "png" else "image/jpeg"

    svg_parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {total} {total}" width="{total * 20}" height="{total * 20}">',
        f'<rect width="{total}" height="{total}" fill="#FFFFFF"/>',
    ]

    # Vẽ 3 ô định vị bo góc màu primary với lõi màu accent
    for fr, fc in ((0, 0), (0, n - 7), (n - 7, 0)):
        x = fc + qz
        y = fr + qz
        svg_parts.append(
            f'<rect x="{x}" y="{y}" width="7" height="7" rx="1.4" fill="{primary}"/>'
        )
        svg_parts.append(
            f'<rect x="{x + 1}" y="{y + 1}" width="5" height="5" rx="0.9" fill="#FFFFFF"/>'
        )
        svg_parts.append(
            f'<rect x="{x + 2}" y="{y + 2}" width="3" height="3" rx="0.6" fill="{accent}"/>'
        )

    # Vẽ các chấm dữ liệu bo tròn
    dot_radius = 0.45
    for r in range(n):
        for c in range(n):
            if _in_finder(r, c, n):
                continue
            if clear_start <= r <= clear_end and clear_start <= c <= clear_end:
                continue
            if matrix[r][c]:
                cx = c + qz + 0.5
                cy = r + qz + 0.5
                svg_parts.append(
                    f'<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{dot_radius}" fill="{primary}"/>'
                )

    # Khung logo trung tâm (viền vàng nhấn #F5A623)
    box_x = qz + (n - logo_side) / 2.0
    box_y = qz + (n - logo_side) / 2.0
    svg_parts.append(
        f'<rect x="{box_x - 0.35:.2f}" y="{box_y - 0.35:.2f}" '
        f'width="{logo_side + 0.7:.2f}" height="{logo_side + 0.7:.2f}" '
        f'rx="0.9" fill="#FFFFFF" stroke="#F5A623" stroke-width="0.24"/>'
    )
    svg_parts.append(
        f'<clipPath id="logo-clip">'
        f'<rect x="{box_x:.2f}" y="{box_y:.2f}" width="{logo_side:.2f}" height="{logo_side:.2f}" rx="0.6"/>'
        f'</clipPath>'
    )
    svg_parts.append(
        f'<image href="data:{mime};base64,{logo_b64}" '
        f'x="{box_x:.2f}" y="{box_y:.2f}" width="{logo_side:.2f}" height="{logo_side:.2f}" '
        f'preserveAspectRatio="xMidYMid meet" clip-path="url(#logo-clip)"/>'
    )
    svg_parts.append("</svg>")

    svg_content = "\n".join(svg_parts)
    svg_path = out / "qr-ltv.svg"
    png_path = out / "qr-ltv-4000.png"
    svg_path.write_text(svg_content, encoding="utf-8")

    html = (
        "<!DOCTYPE html><html><body style='margin:0;padding:0;background:#fff;"
        "width:100vw;height:100vh;display:flex;align-items:center;justify-content:center;'>"
        f"<div style='width:100vw;height:100vh;'>{svg_content}</div>"
        "<style>svg{width:100%;height:100%;display:block;}</style></body></html>"
    )
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(
            viewport={"width": 1000, "height": 1000},
            device_scale_factor=4,
        )
        page.set_content(html, wait_until="load")
        page.screenshot(path=str(png_path))
        browser.close()

    return {
        "svg": str(svg_path),
        "png": str(png_path),
        "logo_ratio": round(logo_ratio, 4),
    }


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    cfg = json.loads((root / "site" / "data" / "config.json").read_text(encoding="utf-8"))
    logo = root / "site" / "assets" / "logo.jpg"
    out_dir = root / "qr" / "out"
    result = make_qr(cfg["siteUrl"], str(logo), str(out_dir))
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
