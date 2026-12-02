from pathlib import Path

from PIL import Image, ImageFilter
import zxingcpp

from make_qr import make_controlnet_style_qr, make_qr

ROOT = Path(__file__).resolve().parent.parent
LOGO = ROOT / "site" / "assets" / "logo.jpg"
TEST_URL = "https://example.github.io/la-chan-ai/"


def _decode_first(img: Image.Image) -> str:
    results = zxingcpp.read_barcodes(img)
    assert results, "Không giải mã được mã QR"
    return results[0].text


def _perspective_coeffs(
    dst_pts: list[tuple[float, float]], src_pts: list[tuple[float, float]]
) -> tuple[float, ...]:
    matrix: list[list[float]] = []
    for (x, y), (sx, sy) in zip(dst_pts, src_pts):
        matrix.append([x, y, 1, 0, 0, 0, -sx * x, -sx * y, sx])
        matrix.append([0, 0, 0, x, y, 1, -sy * x, -sy * y, sy])
    n = 8
    for i in range(n):
        piv = max(range(i, n), key=lambda r: abs(matrix[r][i]))
        matrix[i], matrix[piv] = matrix[piv], matrix[i]
        for j in range(i + 1, n):
            factor = matrix[j][i] / matrix[i][i]
            for k in range(i, n + 1):
                matrix[j][k] -= factor * matrix[i][k]
    res = [0.0] * n
    for i in range(n - 1, -1, -1):
        res[i] = (matrix[i][n] - sum(matrix[i][j] * res[j] for j in range(i + 1, n))) / matrix[i][i]
    return tuple(res)


def test_qr_generation_and_robustness(tmp_path: Path) -> None:
    out_dir = tmp_path / "out"
    res = make_qr(TEST_URL, str(LOGO), str(out_dir))

    svg_path = Path(res["svg"])
    png_path = Path(res["png"])
    poster_path = Path(res["poster"])
    tile_paths = [Path(p) for p in res["tiles"]]

    assert svg_path.exists()
    assert png_path.exists()
    assert poster_path.exists()
    assert len(tile_paths) == 6
    assert all(p.exists() for p in tile_paths)
    assert res["logo_ratio"] <= 0.20, f"Logo chiếm {res['logo_ratio']:.3f} > 0.20"

    svg_text = svg_path.read_text(encoding="utf-8")
    assert "qr-grad" in svg_text
    assert "youth-torch" in svg_text
    assert "green-shield" in svg_text

    img = Image.open(png_path).convert("RGB")
    assert img.size == (4000, 4000)

    # 1. Giải mã ảnh gốc 4000px
    assert _decode_first(img) == TEST_URL

    # 2. Thu nhỏ còn 300px
    small = img.resize((300, 300), Image.Resampling.LANCZOS)
    assert _decode_first(small) == TEST_URL

    # 3. Làm mờ Gaussian bán kính 3 trên bản 1000px
    blurred = img.resize((1000, 1000), Image.Resampling.LANCZOS).filter(
        ImageFilter.GaussianBlur(radius=3)
    )
    assert _decode_first(blurred) == TEST_URL

    # 4. Biến dạng phối cảnh ~15 độ (giả lập nhìn chéo lên màn LED)
    base = img.resize((1000, 1000), Image.Resampling.LANCZOS)
    src = [(0.0, 0.0), (1000.0, 0.0), (1000.0, 1000.0), (0.0, 1000.0)]
    dst = [(110.0, 80.0), (890.0, 110.0), (960.0, 940.0), (40.0, 910.0)]
    skewed = base.transform(
        (1000, 1000),
        Image.Transform.PERSPECTIVE,
        _perspective_coeffs(dst, src),
        fillcolor=(255, 255, 255),
    )
    assert _decode_first(skewed) == TEST_URL

    # 5. Poster sân khấu (Slide 7 & 8 LED) giải mã được
    poster_img = Image.open(poster_path).convert("RGB")
    assert poster_img.size == (2400, 3000)
    assert _decode_first(poster_img) == TEST_URL

    # 6. Ghép lại 6 mảnh biển cầm tay (lưới 3x2) giải mã được
    tiles = [Image.open(p).convert("RGB") for p in tile_paths]
    total_w = tiles[0].width + tiles[1].width + tiles[2].width
    total_h = tiles[0].height + tiles[3].height
    stitched = Image.new("RGB", (total_w, total_h), (255, 255, 255))
    x_offsets = [0, tiles[0].width, tiles[0].width + tiles[1].width]
    for idx, tile in enumerate(tiles):
        col = idx % 3
        row = idx // 3
        stitched.paste(tile, (x_offsets[col], 0 if row == 0 else tiles[0].height))
    assert stitched.size == (4000, 4000)
    assert _decode_first(stitched) == TEST_URL


def test_controlnet_style_qr_robustness(tmp_path: Path) -> None:
    art_bg = ROOT / "qr" / "assets" / "art-bg.png"
    assert art_bg.exists(), "Thiếu ảnh nền AI qr/assets/art-bg.png"

    out_dir = tmp_path / "out_cn"
    res = make_controlnet_style_qr(TEST_URL, str(art_bg), str(LOGO), str(out_dir))

    cn_png = Path(res["png"])
    cn_poster = Path(res["poster"])
    assert cn_png.exists()
    assert cn_poster.exists()
    assert res["logo_ratio"] <= 0.20

    img = Image.open(cn_png).convert("RGB")
    assert img.size == (4000, 4000)
    assert _decode_first(img) == TEST_URL

    small = img.resize((300, 300), Image.Resampling.LANCZOS)
    assert _decode_first(small) == TEST_URL

    blurred = img.resize((1000, 1000), Image.Resampling.LANCZOS).filter(
        ImageFilter.GaussianBlur(radius=3)
    )
    assert _decode_first(blurred) == TEST_URL

    base = img.resize((1000, 1000), Image.Resampling.LANCZOS)
    src = [(0.0, 0.0), (1000.0, 0.0), (1000.0, 1000.0), (0.0, 1000.0)]
    dst = [(110.0, 80.0), (890.0, 110.0), (960.0, 940.0), (40.0, 910.0)]
    skewed = base.transform(
        (1000, 1000),
        Image.Transform.PERSPECTIVE,
        _perspective_coeffs(dst, src),
        fillcolor=(255, 255, 255),
    )
    assert _decode_first(skewed) == TEST_URL

    poster_img = Image.open(cn_poster).convert("RGB")
    assert poster_img.size == (2400, 3000)
    assert _decode_first(poster_img) == TEST_URL
