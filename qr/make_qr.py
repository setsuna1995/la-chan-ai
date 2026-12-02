from __future__ import annotations

import base64
import json
import math
import os
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright
import segno

ROOT = Path(__file__).resolve().parent.parent


def _in_finder(r: int, c: int, n: int) -> bool:
    if r < 7 and c < 7:
        return True
    if r < 7 and c >= n - 7:
        return True
    if r >= n - 7 and c < 7:
        return True
    return False


def _is_data_active(matrix: tuple[tuple[int, ...], ...], r: int, c: int, n: int, clear_start: float, clear_end: float) -> bool:
    if r < 0 or r >= n or c < 0 or c >= n:
        return False
    if _in_finder(r, c, n):
        return False
    if clear_start <= r <= clear_end and clear_start <= c <= clear_end:
        return False
    return bool(matrix[r][c])


def _build_artistic_svg(
    url: str,
    logo_path: str,
    primary: str,
    accent: str,
    shield: str,
) -> tuple[str, float]:
    qr = segno.make(url, error="h")
    matrix = qr.matrix
    n = len(matrix)
    qz = 4
    total = n + 2 * qz

    # Vùng huy hiệu trung tâm (<= 16% diện tích vùng dữ liệu)
    logo_side = max(7, int(math.floor(n * 0.38)))
    if (n - logo_side) % 2 != 0:
        logo_side -= 1
    logo_ratio = (logo_side * logo_side) / (n * n)

    pad_modules = 0.7
    clear_start = (n - logo_side) / 2.0 - pad_modules
    clear_end = (n + logo_side) / 2.0 + pad_modules

    logo_bytes = Path(logo_path).read_bytes()
    logo_b64 = base64.b64encode(logo_bytes).decode("ascii")
    suffix = Path(logo_path).suffix.lower().lstrip(".")
    mime = "image/png" if suffix == "png" else "image/jpeg"

    cx_mid = total / 2.0
    cy_mid = total / 2.0
    half_box = logo_side / 2.0

    svg_parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {total} {total}" width="1000" height="1000">',
        "<defs>",
        f'<linearGradient id="qr-grad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="{total}" y2="{total}">',
        f'<stop offset="0%" stop-color="{primary}"/>',
        f'<stop offset="55%" stop-color="{primary}"/>',
        f'<stop offset="100%" stop-color="{shield}"/>',
        "</linearGradient>",
        f'<linearGradient id="torch-grad" x1="0%" y1="100%" x2="0%" y2="0%">',
        '<stop offset="0%" stop-color="#DC2626"/>',
        '<stop offset="65%" stop-color="#F59E0B"/>',
        '<stop offset="100%" stop-color="#FDE047"/>',
        "</linearGradient>",
        "</defs>",
        f'<rect width="{total}" height="{total}" fill="#FFFFFF"/>',
    ]

    # 1. Ba ô định vị bo góc cách điệu
    for fr, fc in ((0, 0), (0, n - 7), (n - 7, 0)):
        x = fc + qz
        y = fr + qz
        svg_parts.append(
            f'<rect x="{x}" y="{y}" width="7" height="7" rx="1.8" fill="url(#qr-grad)"/>'
        )
        svg_parts.append(
            f'<rect x="{x + 1}" y="{y + 1}" width="5" height="5" rx="1.1" fill="#FFFFFF"/>'
        )
        svg_parts.append(
            f'<rect x="{x + 2}" y="{y + 2}" width="3" height="3" rx="0.9" fill="{accent}"/>'
        )

    # 2. Các module dữ liệu dạng liquid nối mượt theo gradient xanh dương -> xanh lá chắn
    dot_r = 0.44
    dot_d = dot_r * 2.0
    svg_parts.append('<g fill="url(#qr-grad)">')
    for r in range(n):
        for c in range(n):
            if not _is_data_active(matrix, r, c, n, clear_start, clear_end):
                continue
            cx = c + qz + 0.5
            cy = r + qz + 0.5
            svg_parts.append(f'<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{dot_r}"/>')
            if _is_data_active(matrix, r, c + 1, n, clear_start, clear_end):
                svg_parts.append(
                    f'<rect x="{cx:.2f}" y="{cy - dot_r:.2f}" width="1" height="{dot_d:.2f}"/>'
                )
            if _is_data_active(matrix, r + 1, c, n, clear_start, clear_end):
                svg_parts.append(
                    f'<rect x="{cx - dot_r:.2f}" y="{cy:.2f}" width="{dot_d:.2f}" height="1"/>'
                )
            if (
                _is_data_active(matrix, r, c + 1, n, clear_start, clear_end)
                and _is_data_active(matrix, r + 1, c, n, clear_start, clear_end)
                and _is_data_active(matrix, r + 1, c + 1, n, clear_start, clear_end)
            ):
                svg_parts.append(f'<rect x="{cx:.2f}" y="{cy:.2f}" width="1" height="1"/>')
    svg_parts.append("</g>")

    # 3. Huy hiệu trung tâm: Lá chắn xanh + Ngọn đuốc tuổi trẻ + Logo trường
    shield_top = cy_mid - half_box + 0.5
    shield_bot = cy_mid + half_box
    shield_left = cx_mid - half_box
    shield_right = cx_mid + half_box
    shield_mid_y = cy_mid + half_box * 0.25

    # Nền trắng lót dưới huy hiệu
    svg_parts.append(
        f'<rect x="{shield_left - 0.3:.2f}" y="{cy_mid - half_box - 0.3:.2f}" '
        f'width="{logo_side + 0.6:.2f}" height="{logo_side + 0.6:.2f}" '
        f'rx="1.2" fill="#FFFFFF"/>'
    )

    # Khung lá chắn xanh (#15803D)
    svg_parts.append(
        f'<path id="green-shield" d="M {cx_mid:.2f} {shield_top + 0.9:.2f} '
        f'L {shield_right - 0.25:.2f} {shield_top + 1.8:.2f} '
        f'L {shield_right - 0.25:.2f} {shield_mid_y:.2f} '
        f'Q {shield_right - 0.25:.2f} {shield_bot - 1.1:.2f} {cx_mid:.2f} {shield_bot - 0.1:.2f} '
        f'Q {shield_left + 0.25:.2f} {shield_bot - 1.1:.2f} {shield_left + 0.25:.2f} {shield_mid_y:.2f} '
        f'L {shield_left + 0.25:.2f} {shield_top + 1.8:.2f} Z" '
        f'fill="#FFFFFF" stroke="{shield}" stroke-width="0.48" stroke-linejoin="round"/>'
    )

    # Biểu tượng ngọn đuốc tuổi trẻ phía đỉnh lá chắn
    torch_base_y = shield_top + 1.25
    svg_parts.append('<g id="youth-torch">')
    # Tay cầm đuốc
    svg_parts.append(
        f'<rect x="{cx_mid - 0.32:.2f}" y="{torch_base_y - 0.2:.2f}" '
        f'width="0.64" height="1.15" rx="0.2" fill="{primary}"/>'
    )
    # Ngọn lửa ngoài (vàng cam -> đỏ)
    svg_parts.append(
        f'<path d="M {cx_mid:.2f} {torch_base_y - 1.85:.2f} '
        f'C {cx_mid + 1.15:.2f} {torch_base_y - 0.95:.2f}, '
        f'{cx_mid + 0.85:.2f} {torch_base_y + 0.1:.2f}, '
        f'{cx_mid:.2f} {torch_base_y + 0.05:.2f} '
        f'C {cx_mid - 0.85:.2f} {torch_base_y + 0.1:.2f}, '
        f'{cx_mid - 1.15:.2f} {torch_base_y - 0.95:.2f}, '
        f'{cx_mid:.2f} {torch_base_y - 1.85:.2f} Z" fill="url(#torch-grad)"/>'
    )
    # Lõi lửa vàng sáng
    svg_parts.append(
        f'<path d="M {cx_mid:.2f} {torch_base_y - 1.2:.2f} '
        f'C {cx_mid + 0.45:.2f} {torch_base_y - 0.65:.2f}, '
        f'{cx_mid + 0.35:.2f} {torch_base_y - 0.05:.2f}, '
        f'{cx_mid:.2f} {torch_base_y - 0.05:.2f} '
        f'C {cx_mid - 0.35:.2f} {torch_base_y - 0.05:.2f}, '
        f'{cx_mid - 0.45:.2f} {torch_base_y - 0.65:.2f}, '
        f'{cx_mid:.2f} {torch_base_y - 1.2:.2f} Z" fill="#FEF08A"/>'
    )
    svg_parts.append("</g>")

    # Logo Trường THPT Lương Thế Vinh đặt gọn bên trong lá chắn
    img_w = logo_side * 0.68
    img_h = logo_side * 0.68
    img_x = cx_mid - img_w / 2.0
    img_y = torch_base_y + 0.95
    svg_parts.append(
        f'<image href="data:{mime};base64,{logo_b64}" '
        f'x="{img_x:.2f}" y="{img_y:.2f}" width="{img_w:.2f}" height="{img_h:.2f}" '
        f'preserveAspectRatio="xMidYMid meet"/>'
    )
    svg_parts.append("</svg>")

    return "\n".join(svg_parts), round(logo_ratio, 4)


def _render_outputs_with_playwright(
    svg_content: str,
    png_path: Path,
    poster_path: Path,
    primary: str,
    shield: str,
) -> None:
    qr_html = (
        "<!DOCTYPE html><html><head><meta charset='utf-8'>"
        "<style>html,body{margin:0;padding:0;width:1000px;height:1000px;overflow:hidden;background:#fff;}"
        "svg{display:block;width:1000px;height:1000px;}</style></head>"
        f"<body>{svg_content}</body></html>"
    )

    poster_html = f"""<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<style>
  * {{ box-sizing: border-box; }}
  html, body {{
    margin: 0; padding: 0;
    width: 800px; height: 1000px; overflow: hidden;
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    background: linear-gradient(155deg, {primary} 0%, #16326E 52%, {shield} 100%);
    color: #FFFFFF;
  }}
  .poster {{
    width: 100%; height: 100%;
    padding: 38px 44px;
    display: flex; flex-direction: column; align-items: center; justify-content: space-between;
    position: relative;
  }}
  .hero {{
    text-align: center;
    display: flex; flex-direction: column; align-items: center; gap: 8px;
  }}
  .badge {{
    display: inline-flex; align-items: center; gap: 8px;
    padding: 6px 16px; border-radius: 999px;
    background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.35);
    font-size: 15px; font-weight: 700; letter-spacing: 0.4px;
  }}
  h1 {{
    margin: 4px 0 0;
    font-size: 44px; font-weight: 800; letter-spacing: 0.5px; line-height: 1.1;
  }}
  .school {{
    margin: 0; font-size: 20px; font-weight: 600; color: #FDE68A;
  }}
  .qr-frame {{
    background: #FFFFFF;
    padding: 26px;
    border-radius: 28px;
    border: 5px solid #F5A623;
    box-shadow: 0 18px 42px rgba(0,0,0,0.28);
    width: 560px; height: 560px;
    display: flex; align-items: center; justify-content: center;
  }}
  .qr-frame svg {{
    width: 100%; height: 100%; display: block;
  }}
  .footer-cta {{
    text-align: center;
    display: flex; flex-direction: column; align-items: center; gap: 12px;
  }}
  .cta-title {{
    margin: 0; font-size: 22px; font-weight: 700;
  }}
  .pills {{
    display: flex; flex-wrap: wrap; justify-content: center; gap: 10px;
  }}
  .pill {{
    padding: 8px 14px; border-radius: 999px;
    background: rgba(255,255,255,0.16);
    border: 1px solid rgba(255,255,255,0.32);
    font-size: 14px; font-weight: 600;
  }}
</style>
</head>
<body>
  <div class="poster">
    <div class="hero">
      <div class="badge">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="#15803D" stroke="#FFFFFF" stroke-width="2"/>
          <path d="M12 6c2 2.2 2 4.3 0 6-2-1.7-2-3.8 0-6z" fill="#FDE047"/>
        </svg>
        <span>NGỌN ĐUỐC TUỔI TRẺ · LÁ CHẮN XANH</span>
      </div>
      <h1>LTV – LÁ CHẮN AI</h1>
      <p class="school">Trường Trung học phổ thông Lương Thế Vinh</p>
    </div>

    <div class="qr-frame">
      {svg_content}
    </div>

    <div class="footer-cta">
      <p class="cta-title">Quét mã QR để mở ngay trên điện thoại</p>
      <div class="pills">
        <span class="pill">Trợ lý cảnh báo 24/7</span>
        <span class="pill">17 loại núp bóng</span>
        <span class="pill">Thiệp cam kết</span>
        <span class="pill">Đường dây nóng</span>
      </div>
    </div>
  </div>
</body>
</html>"""

    with sync_playwright() as p:
        browser = p.chromium.launch()

        ctx_qr = browser.new_context(viewport={"width": 1000, "height": 1000}, device_scale_factor=4)
        page_qr = ctx_qr.new_page()
        page_qr.set_content(qr_html, wait_until="load")
        page_qr.screenshot(path=str(png_path), type="png")
        ctx_qr.close()

        ctx_poster = browser.new_context(viewport={"width": 800, "height": 1000}, device_scale_factor=3)
        page_poster = ctx_poster.new_page()
        page_poster.set_content(poster_html, wait_until="load")
        page_poster.screenshot(path=str(poster_path), type="png")
        ctx_poster.close()

        browser.close()


def _export_six_tiles(png_path: Path, tiles_dir: Path) -> list[str]:
    tiles_dir.mkdir(parents=True, exist_ok=True)
    img = Image.open(png_path).convert("RGB")
    w, h = img.size
    col_bounds = [0, w // 3, (2 * w) // 3, w]
    row_bounds = [0, h // 2, h]

    paths: list[str] = []
    idx = 1
    for r in range(2):
        for c in range(3):
            crop = img.crop((col_bounds[c], row_bounds[r], col_bounds[c + 1], row_bounds[r + 1]))
            tile_path = tiles_dir / f"bien-{idx}.png"
            crop.save(tile_path, format="PNG")
            paths.append(str(tile_path))
            idx += 1
    return paths


def make_qr(
    url: str,
    logo_path: str,
    out_dir: str,
    primary: str = "#1D3C8E",
    accent: str = "#B91C1C",
    shield: str = "#15803D",
) -> dict[str, object]:
    """Tạo mã QR nghệ thuật (ngọn đuốc, lá chắn xanh, logo trường), poster LED và 6 mảnh biển cầm tay."""
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)

    svg_content, logo_ratio = _build_artistic_svg(url, logo_path, primary, accent, shield)
    svg_path = out / "qr-ltv.svg"
    png_path = out / "qr-ltv-4000.png"
    poster_path = out / "qr-ltv-poster.png"
    tiles_dir = out / "tiles"

    svg_path.write_text(svg_content, encoding="utf-8")
    _render_outputs_with_playwright(svg_content, png_path, poster_path, primary, shield)
    tile_paths = _export_six_tiles(png_path, tiles_dir)

    return {
        "svg": str(svg_path),
        "png": str(png_path),
        "poster": str(poster_path),
        "tiles": tile_paths,
        "logo_ratio": logo_ratio,
    }


def _build_controlnet_svg(
    url: str,
    art_bg_path: str,
    logo_path: str,
    primary: str = "#0B1E4F",
    accent: str = "#B91C1C",
    shield: str = "#15803D",
) -> tuple[str, float]:
    qr = segno.make(url, error="h")
    matrix = qr.matrix
    n = len(matrix)
    qz = 4
    total = n + 2 * qz

    logo_side = max(7, int(math.floor(n * 0.36)))
    if (n - logo_side) % 2 != 0:
        logo_side -= 1
    logo_ratio = (logo_side * logo_side) / (n * n)

    pad_modules = 0.65
    clear_start = (n - logo_side) / 2.0 - pad_modules
    clear_end = (n + logo_side) / 2.0 + pad_modules

    art_bytes = Path(art_bg_path).read_bytes()
    art_b64 = base64.b64encode(art_bytes).decode("ascii")
    art_suffix = Path(art_bg_path).suffix.lower().lstrip(".")
    art_mime = "image/jpeg" if art_suffix in {"jpg", "jpeg"} else "image/png"

    logo_bytes = Path(logo_path).read_bytes()
    logo_b64 = base64.b64encode(logo_bytes).decode("ascii")
    logo_suffix = Path(logo_path).suffix.lower().lstrip(".")
    logo_mime = "image/png" if logo_suffix == "png" else "image/jpeg"

    cx_mid = total / 2.0
    cy_mid = total / 2.0
    half_box = logo_side / 2.0

    svg_parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {total} {total}" width="1000" height="1000">',
        f'<rect width="{total}" height="{total}" fill="#FFFFFF"/>',
        f'<clipPath id="cn-matrix-clip"><rect x="{qz}" y="{qz}" width="{n}" height="{n}" rx="1.2"/></clipPath>',
        f'<image href="data:{art_mime};base64,{art_b64}" x="{qz}" y="{qz}" width="{n}" height="{n}" '
        f'preserveAspectRatio="xMidYMid slice" clip-path="url(#cn-matrix-clip)"/>',
    ]

    # Viền trắng mảnh tách 3 ô định vị khỏi nền tranh AI
    for fr, fc in ((0, 0), (0, n - 7), (n - 7, 0)):
        x = fc + qz
        y = fr + qz
        svg_parts.append(
            f'<rect x="{x - 0.5}" y="{y - 0.5}" width="8" height="8" rx="2.1" fill="#FFFFFF" fill-opacity="0.92"/>'
        )
        svg_parts.append(
            f'<rect x="{x}" y="{y}" width="7" height="7" rx="1.7" fill="{primary}"/>'
        )
        svg_parts.append(
            f'<rect x="{x + 1}" y="{y + 1}" width="5" height="5" rx="1.1" fill="#FFFFFF"/>'
        )
        svg_parts.append(
            f'<rect x="{x + 2}" y="{y + 2}" width="3" height="3" rx="0.8" fill="{accent}"/>'
        )

    # Lõi module tương phản (kích thước 60% module) giữ nổi bật tranh AI ở vùng viền xung quanh
    core_r = 0.30
    for r in range(n):
        for c in range(n):
            if _in_finder(r, c, n):
                continue
            if clear_start <= r <= clear_end and clear_start <= c <= clear_end:
                continue
            cx = c + qz + 0.5
            cy = r + qz + 0.5
            if matrix[r][c]:
                svg_parts.append(
                    f'<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{core_r}" fill="{primary}"/>'
                )
            else:
                svg_parts.append(
                    f'<circle cx="{cx:.2f}" cy="{cy:.2f}" r="{core_r - 0.01:.2f}" fill="#FFFFFF" fill-opacity="0.93"/>'
                )

    # Huy hiệu lá chắn xanh + logo trường ở trung tâm (nhận ánh sáng từ ngọn đuốc phía sau)
    shield_top = cy_mid - half_box
    shield_bot = cy_mid + half_box
    shield_left = cx_mid - half_box
    shield_right = cx_mid + half_box
    shield_mid_y = cy_mid + half_box * 0.25

    svg_parts.append(
        f'<path d="M {cx_mid:.2f} {shield_top:.2f} '
        f'L {shield_right - 0.15:.2f} {shield_top + 1.15:.2f} '
        f'L {shield_right - 0.15:.2f} {shield_mid_y:.2f} '
        f'Q {shield_right - 0.15:.2f} {shield_bot - 1.0:.2f} {cx_mid:.2f} {shield_bot:.2f} '
        f'Q {shield_left + 0.15:.2f} {shield_bot - 1.0:.2f} {shield_left + 0.15:.2f} {shield_mid_y:.2f} '
        f'L {shield_left + 0.15:.2f} {shield_top + 1.15:.2f} Z" '
        f'fill="#FFFFFF" fill-opacity="0.96" stroke="{shield}" stroke-width="0.46" stroke-linejoin="round"/>'
    )
    img_w = logo_side * 0.72
    img_h = logo_side * 0.72
    svg_parts.append(
        f'<image href="data:{logo_mime};base64,{logo_b64}" '
        f'x="{cx_mid - img_w / 2.0:.2f}" y="{cy_mid - img_h / 2.0 + 0.15:.2f}" '
        f'width="{img_w:.2f}" height="{img_h:.2f}" preserveAspectRatio="xMidYMid meet"/>'
    )
    svg_parts.append("</svg>")

    return "\n".join(svg_parts), round(logo_ratio, 4)


def make_controlnet_style_qr(
    url: str,
    art_bg_path: str,
    logo_path: str,
    out_dir: str,
    primary: str = "#0B1E4F",
    accent: str = "#B91C1C",
    shield: str = "#15803D",
) -> dict[str, object]:
    """Tạo mã QR nghệ thuật phong cách ControlNet kết hợp tranh minh họa AI và lõi quét độ bền cao."""
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)

    svg_content, logo_ratio = _build_controlnet_svg(
        url, art_bg_path, logo_path, primary=primary, accent=accent, shield=shield
    )
    svg_path = out / "qr-ltv-controlnet.svg"
    png_path = out / "qr-ltv-controlnet.png"
    poster_path = out / "qr-ltv-controlnet-poster.png"

    svg_path.write_text(svg_content, encoding="utf-8")
    _render_outputs_with_playwright(svg_content, png_path, poster_path, "#1D3C8E", shield)

    return {
        "svg": str(svg_path),
        "png": str(png_path),
        "poster": str(poster_path),
        "logo_ratio": logo_ratio,
    }


def main() -> None:
    cfg = json.loads((ROOT / "site" / "data" / "config.json").read_text(encoding="utf-8"))
    target_url = os.environ.get("SITE_URL") or cfg["siteUrl"]
    logo_path = str(ROOT / "site" / "assets" / "logo.jpg")
    out_dir = str(ROOT / "qr" / "out")

    result = make_qr(
        url=target_url,
        logo_path=logo_path,
        out_dir=out_dir,
    )
    art_bg = ROOT / "qr" / "assets" / "art-bg.png"
    if art_bg.exists():
        result["controlnet"] = make_controlnet_style_qr(
            url=target_url,
            art_bg_path=str(art_bg),
            logo_path=logo_path,
            out_dir=out_dir,
        )
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
