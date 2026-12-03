import functools
import http.server
import json
import shutil
import socketserver
import threading
from pathlib import Path

import pytest
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SITE_DIR = ROOT / "site"
APPROVED_DIR = ROOT / "tests" / "fixtures" / "approved"
SCREENS_DIR = ROOT / "docs" / "screens"
FALLBACK_TEXT = (
    "Mình chưa có thông tin về món này. Đừng thử. "
    "Hãy báo thầy cô/bố mẹ hoặc gọi đường dây nóng."
)


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args: object) -> None:  # noqa: A002
        return


def _start_server(directory: Path) -> tuple[socketserver.TCPServer, str]:
    handler = functools.partial(_QuietHandler, directory=str(directory))
    server = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, f"http://127.0.0.1:{port}"


@pytest.fixture(scope="module")
def live_url() -> str:
    server, url = _start_server(SITE_DIR)
    try:
        yield url
    finally:
        server.shutdown()
        server.server_close()


@pytest.fixture()
def approved_url(tmp_path: Path) -> str:
    copied = tmp_path / "site"
    shutil.copytree(SITE_DIR, copied)
    for name in ("qa.json", "types.json", "config.json"):
        shutil.copy2(APPROVED_DIR / name, copied / "data" / name)
    server, url = _start_server(copied)
    try:
        yield url
    finally:
        server.shutdown()
        server.server_close()


def test_mobile_site_smoke_and_screenshots(live_url: str) -> None:
    SCREENS_DIR.mkdir(parents=True, exist_ok=True)
    external_requests: list[str] = []
    dialogs: list[str] = []

    with sync_playwright() as p:
        browser = p.chromium.launch()
        context = browser.new_context(
            viewport={"width": 375, "height": 812},
            accept_downloads=True,
        )
        page = context.new_page()
        page.on(
            "request",
            lambda req: (
                external_requests.append(req.url)
                if not req.url.startswith(live_url) and not req.url.startswith("data:")
                else None
            ),
        )
        page.on("dialog", lambda d: (dialogs.append(d.message), d.dismiss()))

        page.goto(live_url, wait_until="networkidle")
        assert not external_requests, f"Có request ra ngoài: {external_requests}"

        # Không cuộn ngang
        has_h_scroll = page.evaluate(
            "document.documentElement.scrollWidth > window.innerWidth"
        )
        assert not has_h_scroll, "Trang bị cuộn ngang ở viewport 375px"

        # Kiểm tra kích thước vùng chạm >= 44px cho các điều khiển chính
        for selector in (
            "nav a",
            ".chip-btn",
            ".qa-tab-btn",
            ".qa-trigger",
            ".filter-btn",
            ".type-detail-toggle",
            "#hotline-btn",
            "#share-card-btn",
        ):
            loc = page.locator(selector).first
            box = loc.bounding_box()
            assert box is not None, f"Không tìm thấy {selector}"
            assert box["height"] >= 44, f"{selector} height={box['height']} < 44"
            assert box["width"] >= 44, f"{selector} width={box['width']} < 44"

        # Các câu hỏi thường gặp (mục riêng #sec-qa): tiêu đề, lọc tab & mở accordion
        assert page.locator("#title-qa").inner_text().strip() == "Các câu hỏi thường gặp"
        assert page.locator("#sec-qa #qa-library").count() == 1
        assert page.locator("#sec-assistant #qa-library").count() == 0
        assert page.locator(".nav-link[href='#sec-qa']").count() == 1

        # Kiểm tra thuộc tính AOS và delay hợp lệ (bội số 50)
        aos_info = page.evaluate("""() => {
            const els = [...document.querySelectorAll('[data-aos]')];
            const delays = els.map(el => el.getAttribute('data-aos-delay')).filter(Boolean);
            return { count: els.length, badDelays: delays.filter(d => Number(d) % 50 !== 0) };
        }""")
        assert aos_info["count"] > 0
        assert aos_info["badDelays"] == [], f"Delay AOS không hợp lệ: {aos_info['badDelays']}"

        # Áp phích tuyên truyền tải đầy đủ ảnh
        posters = page.locator("img.poster-img")
        assert posters.count() == 3
        for i in range(3):
            p_img = posters.nth(i)
            p_img.scroll_into_view_if_needed()
            # Ảnh dùng loading="lazy": chờ sự kiện load thay vì đọc trạng thái ngay sau khi cuộn tới.
            assert p_img.evaluate(
                """el => el.complete && el.naturalWidth > 0 ? true : new Promise((resolve) => {
                    el.addEventListener("load", () => resolve(el.naturalWidth > 0), { once: true });
                    el.addEventListener("error", () => resolve(false), { once: true });
                })"""
            ), f"Poster {i} chưa tải"

        for tab_name in ("phap-luat", "tinh-huong"):
            tab_btn = page.locator(f".qa-tab-btn[data-tab='{tab_name}']")
            tab_btn.click()
            assert tab_btn.get_attribute("aria-pressed") == "true"
            assert page.locator(".qa-trigger").count() >= 1

        first_trigger = page.locator(".qa-trigger").first
        first_trigger.click()
        assert first_trigger.get_attribute("aria-expanded") == "true"
        assert page.locator(".qa-item.is-open .qa-panel").first.is_visible()

        # Gợi ý tức thì khi gõ và ẩn khi gửi
        page.locator("#query-input").fill("nước vui")
        assert page.locator("#qa-live-suggest").is_visible()
        assert page.locator(".qa-live-item").count() >= 1

        # Không còn dải băng thử nghiệm hay nhãn nháp
        assert page.locator("#preview-banner").count() == 0
        assert page.get_by_text("Bản thử nghiệm – nội dung đang chờ nhà trường duyệt.").count() == 0
        assert page.get_by_text("Đang chờ trường xác nhận số").count() == 0

        # Ô trống -> gợi ý nhập + quick chips
        page.locator("#query-input").fill("   ")
        page.locator("#query-form button[type='submit']").click()
        assert page.locator("#assistant-hint").is_visible()
        assert page.locator(".chip-btn").count() >= 4

        # Câu dài tự nhiên -> khớp khối "Dấu hiệu nghi vấn"
        page.locator("#query-input").fill("bạn em cho cái kẹo gấu lạ lắm có sao không")
        page.locator("#query-form button[type='submit']").click()
        assert not page.locator("#qa-live-suggest").is_visible()
        assert page.locator("#assistant-result").get_by_text("Dấu hiệu nghi vấn", exact=True).is_visible()
        page.locator("#sec-assistant").screenshot(path=str(SCREENS_DIR / "01-tro-ly.png"))

        # Câu khớp lưng chừng -> suggest
        page.locator("#query-input").fill("kẹo dẻo có ma túy vị có khác không")
        page.locator("#query-form button[type='submit']").click()
        assert page.get_by_text(FALLBACK_TEXT).is_visible()
        suggest_btns = page.locator(".suggest-btn")
        assert 1 <= suggest_btns.count() <= 3

        # Vô nghĩa -> fallback
        page.locator("#query-input").fill("máy giặt")
        page.locator("#query-form button[type='submit']").click()
        assert page.get_by_text(FALLBACK_TEXT).is_visible()

        # Lưới 17 thẻ + ảnh minh họa tải đầy đủ + bỏ Nguồn ảnh + chi tiết thu gọn/mở rộng + lọc 4 nhóm
        cards = page.locator(".type-card")
        assert cards.count() == 17
        assert page.get_by_text("Nháp – chờ đề cương BTC").count() == 0
        assert page.get_by_text("Nguồn ảnh:").count() == 0
        photos = page.locator(".type-card img.type-photo")
        assert photos.count() == 17
        for i in range(17):
            img = photos.nth(i)
            img.scroll_into_view_if_needed()
            assert img.evaluate("el => el.complete && el.naturalWidth > 0"), f"Ảnh thứ {i} chưa tải"

        first_ref = cards.first.locator("a.ref-link")
        assert (first_ref.get_attribute("href") or "").startswith("https://")
        assert not first_ref.is_visible()

        first_toggle = cards.first.locator(".type-detail-toggle")
        assert first_toggle.get_attribute("aria-expanded") == "false"
        first_toggle.click()
        assert first_toggle.get_attribute("aria-expanded") == "true"
        assert first_ref.is_visible()
        first_toggle.click()
        assert first_toggle.get_attribute("aria-expanded") == "false"
        assert not first_ref.is_visible()

        page.locator(".filter-btn[data-group='ban-tong-hop']").click()
        assert page.locator(".type-card:visible").count() == 1
        page.locator(".filter-btn[data-group='all']").click()
        assert page.locator(".type-card:visible").count() == 17
        page.locator("#sec-types").screenshot(path=str(SCREENS_DIR / "02-17-loai.png"))

        # Chống XSS trên thiệp + fallback tải PNG
        page.evaluate("Object.defineProperty(navigator, 'canShare', { value: undefined, configurable: true })")
        page.locator("#from-name").fill("<img src=x onerror=alert(1)>")
        page.locator("#to-name").fill("Bạn Thân")
        assert page.locator("img[src='x']").count() == 0
        assert not dialogs

        page.locator("#from-name").fill("Minh")
        page.locator("#to-name").fill("Danh")
        page.locator(".theme-btn[data-theme='sunset']").click()
        assert page.locator(".theme-btn[data-theme='sunset']").get_attribute("aria-pressed") == "true"
        with page.expect_download() as download_info:
            page.locator("#share-card-btn").click()
        assert download_info.value.suggested_filename == "thiep-cam-ket.png"
        page.wait_for_timeout(350)
        page.locator("#sec-card").screenshot(path=str(SCREENS_DIR / "03-thiep.png"))

        # Đường dây nóng & hộp thư Bộ Công an đã kích hoạt + sao chép nhanh icon 44x44
        hotline = page.locator("#hotline-btn")
        assert hotline.get_attribute("aria-disabled") is None
        assert hotline.get_attribute("href") == "tel:0769040404"
        assert hotline.evaluate("el => getComputedStyle(el).textAlign") == "center"
        assert page.locator("#hotline-number-text").inner_text().strip() == "0769.04.04.04"
        copy_hotline_btn = page.locator("#copy-hotline-btn")
        assert copy_hotline_btn.is_visible()
        ch_box = copy_hotline_btn.bounding_box()
        assert ch_box is not None and ch_box["width"] >= 44 and ch_box["height"] >= 44
        copy_hotline_btn.click()
        page.locator("#copy-hotline-status").wait_for(state="visible", timeout=3000)
        assert page.locator("#copy-hotline-status").is_visible()
        assert copy_hotline_btn.evaluate("el => el.classList.contains('is-copied')")

        inbox = page.locator("#inbox-btn")
        assert inbox.is_visible()
        assert inbox.get_attribute("href") == "mailto:tiepnhantogiactoipham@mps.gov.vn"
        assert inbox.evaluate("el => getComputedStyle(el).textAlign") == "center"
        assert page.locator("#inbox-email-text").inner_text() == "tiepnhantogiactoipham@mps.gov.vn"
        copy_inbox_btn = page.locator("#copy-inbox-btn")
        assert copy_inbox_btn.is_visible()
        ci_box = copy_inbox_btn.bounding_box()
        assert ci_box is not None and ci_box["width"] >= 44 and ci_box["height"] >= 44
        copy_inbox_btn.click()
        page.locator("#copy-inbox-status").wait_for(state="visible", timeout=3000)
        assert page.locator("#copy-inbox-status").is_visible()
        assert copy_inbox_btn.evaluate("el => el.classList.contains('is-copied')")
        page.locator("#sec-hotline").screenshot(path=str(SCREENS_DIR / "04-duong-day-nong.png"))

        # Chân trang
        assert page.get_by_text("Nội dung tham khảo, không thay thế cơ quan chức năng.").is_visible()

        # Cuộn mượt khi bấm nav pill + nút lên đầu trang (>= 44x44)
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(150)
        page.locator(".nav-link[href='#sec-types']").click()
        page.wait_for_timeout(950)
        assert page.locator("#sec-types .type-card.aos-animate").count() >= 1
        page.locator(".nav-link[href='#sec-hotline']").click()
        page.wait_for_timeout(950)
        assert page.evaluate("window.scrollY") > 500
        back_top = page.locator("#back-to-top")
        assert back_top.evaluate("el => el.classList.contains('is-shown')")
        back_box = back_top.bounding_box()
        assert back_box is not None and back_box["width"] >= 44 and back_box["height"] >= 44
        back_top.click()
        page.wait_for_timeout(800)
        assert page.evaluate("window.scrollY") < 100

        # Kiểm tra không cuộn ngang trên tablet (768px) và desktop (1280px)
        for vp in ({"width": 768, "height": 1024}, {"width": 1280, "height": 900}):
            page.set_viewport_size(vp)
            assert not page.evaluate(
                "document.documentElement.scrollWidth > window.innerWidth"
            ), f"Trang bị cuộn ngang ở viewport {vp['width']}px"

        browser.close()


def test_approved_fixture_hides_preview_banner(approved_url: str) -> None:
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 375, "height": 812})
        page.goto(approved_url, wait_until="networkidle")

        assert page.locator("#preview-banner").count() == 0 or not page.locator("#preview-banner").is_visible()
        assert page.get_by_text("Nháp – chờ đề cương BTC").count() == 0
        href = page.locator("#hotline-btn").get_attribute("href") or ""
        assert href.startswith("tel:")
        assert page.locator("#inbox-btn").is_visible()
        browser.close()


TRAIT_WARNING = "Không khớp loại nào không có nghĩa là món đồ vô hại."


def test_trait_checker_hidden_until_reviewed_then_scores(live_url: str) -> None:
    traits = json.loads((SITE_DIR / "data" / "traits.json").read_text(encoding="utf-8"))
    with sync_playwright() as p:
        browser = p.chromium.launch()

        page = browser.new_page(viewport={"width": 390, "height": 844})
        page.goto(live_url)
        page.wait_for_selector("#query-input")
        if traits["reviewed"] is not True:
            assert not page.locator("#trait-checker").is_visible()
        page.close()

        page = browser.new_page(viewport={"width": 390, "height": 844})
        page.route("**/data/traits.json", lambda route: route.fulfill(json={**traits, "reviewed": True}))
        page.goto(live_url)
        page.wait_for_selector("#trait-checker:not([hidden])")
        page.locator("#trait-checker > summary").click()
        assert page.get_by_text("Tích những gì bạn nhìn thấy").is_visible()
        assert page.get_by_text(TRAIT_WARNING).is_visible()

        page.get_by_label("Gói bột màu hoặc sirô để pha nước").check()
        page.get_by_label("Vị trái cây ngọt gắt như nho, xoài, dâu").check()
        first = page.locator(".trait-result").first
        assert "nước vui" in first.inner_text().lower()
        assert "Khớp 2/5 đặc điểm" in first.inner_text()
        assert page.locator(".trait-result").count() <= 3
        assert page.get_by_text(TRAIT_WARNING).is_visible()

        first.get_by_role("button", name="Xem thẻ cảnh báo").click()
        page.wait_for_timeout(1500)
        card_box = page.locator("#type-nuoc-vui").bounding_box()
        assert card_box and 0 <= card_box["y"] < 844

        page.locator("#trait-checker > summary").scroll_into_view_if_needed()
        page.get_by_role("button", name="Bỏ chọn tất cả").click()
        page.wait_for_timeout(100)
        assert page.locator(".trait-result").count() == 0
        assert page.locator("#trait-checker input:checked").count() == 0
        browser.close()
