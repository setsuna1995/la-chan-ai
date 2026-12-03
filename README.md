# Trường Trung học phổ thông Lương Thế Vinh (LTV) – Lá chắn AI

Trang web tĩnh hỗ trợ học sinh Trường Trung học phổ thông Lương Thế Vinh tra cứu nhanh dấu hiệu ma túy, xem danh mục 17 loại ma túy kèm hình ảnh minh họa theo Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026, tra cứu kiến thức pháp luật và tình huống thực tế, tải xuống thiệp cam kết bạn thân và kết nối đường dây nóng, hộp thư tố giác tội phạm của Bộ Công an. Phần hỏi đáp tra cứu ngay trên trình duyệt. Khi có mạng, câu hỏi được gửi tới máy chủ của chính trang để hiểu cách diễn đạt tự nhiên và viết câu mở đầu; máy chủ không lưu câu hỏi và không nhận tên người dùng.

## Chạy thử trên máy cá nhân

Khởi động máy chủ tĩnh cho thư mục nguồn bằng lệnh sau.

```bash
python -m http.server -d site 8080
```

Sau khi chạy lệnh trên, bạn mở trình duyệt tại địa chỉ `http://127.0.0.1:8080` để xem trước toàn bộ giao diện.

## Triển khai lên Cloudflare Workers

Trang tĩnh và các API tìm kiếm chạy chung trên một Worker. Bạn đăng nhập Cloudflare rồi triển khai bằng hai lệnh sau.

```bash
npx wrangler login
npx wrangler deploy
```

Khi trang chạy ở nơi không có Worker (GitHub Pages hoặc mở trực tiếp tệp), phần hỏi đáp tự quay về tra cứu ngay trên máy.

## Tạo kho lưu trữ GitHub và bật GitHub Pages

1. Tạo một kho lưu trữ công khai mới trên GitHub và đẩy mã nguồn từ nhánh `main` lên kho lưu trữ đó.
2. Mở mục **Settings → Pages** trên trang cấu hình của kho lưu trữ.
3. Trong phần **Build and deployment → Source**, chọn **GitHub Actions** rồi dùng mẫu **Deploy static content to Pages** trỏ tới thư mục `site` (hoặc xuất bản nội dung thư mục này lên nhánh `gh-pages`).
4. Khi GitHub cấp đường dẫn chính thức (ví dụ `https://ten-tai-khoan.github.io/la-chan-ai/`), bạn cập nhật trường `siteUrl` trong tệp cấu hình `site/data/config.json` rồi sinh lại mã QR theo hướng dẫn bên dưới.

## Trạng thái dữ liệu chính thức

Toàn bộ nội dung đã được hoàn thiện theo bản chính thức (không còn dải băng hay nhãn thử nghiệm):

- [x] **17 loại ma túy kèm ảnh minh họa (`site/data/types.json` và `site/assets/drugs/`):** Đầy đủ 17 loại theo Phần 6 của Bộ câu hỏi Cuộc thi Trường học không ma túy năm 2026, kèm hình ảnh trích trực tiếp từ tài liệu và đã chuyển toàn bộ sang trạng thái chính thức (`draft` đặt thành `false`).
- [x] **Bộ câu hỏi–đáp (`site/data/qa.json`):** Tổng hợp kiến thức nhận diện, pháp luật và xử phạt hành chính, hình sự cùng 15 tình huống thực tế, bổ sung các câu về chất mới có dẫn nguồn (`reviewed` đặt thành `true` ở tất cả 121 câu).
- [x] **Đường dây nóng Bộ Công an (`site/data/config.json`):** Đường dây nóng 24/7 của Cục Cảnh sát điều tra tội phạm về ma túy (`0769.04.04.04`) tiếp nhận qua điện thoại, Zalo và tin nhắn (`verified` đặt thành `true`).
- [x] **Hộp thư tố giác Bộ Công an (`site/data/config.json`):** Địa chỉ hộp thư điện tử `tiepnhantogiactoipham@mps.gov.vn` kèm nút mở ứng dụng thư và nút sao chép nhanh địa chỉ (`verified` đặt thành `true`).
- [x] **Thiệp cam kết tải xuống:** Cho phép chọn giao diện, tranh minh họa hoặc ảnh cá nhân rồi tải xuống trực tiếp tệp ảnh thiệp cam kết.

Sau mỗi lần chỉnh sửa dữ liệu, hãy chạy lại hai lệnh kiểm tra nội dung và văn phong tiếng Việt bên dưới.

```bash
node --test tests/
pytest tests/test_prose_vi.py
```

## Sinh lại mã QR nghệ thuật

Bất cứ khi nào bạn thay đổi đường dẫn trang hoặc thay ảnh logo trường, hãy chạy hai lệnh sau để cập nhật lại toàn bộ tệp vectơ (`qr/out/qr-ltv.svg`), bản in (`qr/out/qr-ltv-4000.png`), áp phích màn hình (`qr/out/qr-ltv-poster.png`) và bộ sáu mảnh ghép cho sáu biển cầm tay trong thư mục đầu ra `qr/out/tiles` nhé.

```bash
python qr/make_qr.py
pytest qr/
```

## Kiểm tra mã QR trên màn hình phát sáng (LED) sân khấu

- [ ] Dùng tệp ảnh áp phích `qr/out/qr-ltv-poster.png` hoặc tệp ảnh khổ lớn `qr/out/qr-ltv-4000.png` (hay tệp vectơ `qr/out/qr-ltv.svg`) chèn vào trang trình chiếu số 7 và số 8, giữ nguyên khoảng viền trắng xung quanh mã.
- [ ] In sáu mảnh `qr/out/tiles/bien-1.png` tới `qr/out/tiles/bien-6.png` lên mặt sau của sáu biển cầm tay theo thứ tự hàng trên (từ trái sang phải: 1, 2, 3) và hàng dưới (4, 5, 6) để ghép thành một mã QR lớn ở trung tâm sân khấu.
- [ ] Thử quét bằng camera mặc định của ít nhất ba điện thoại khác nhau (gồm cả máy iPhone, Android và thiết bị đời cũ).
- [ ] Đứng tại hàng ghế cuối hội trường trong điều kiện ánh sáng sân khấu thật, hướng camera lên màn hình LED và xác nhận mở đúng trang trong vài giây.

## Bộ kiểm thử tự động

```bash
node --test tests/
pytest tests/test_prose_vi.py tests/test_e2e.py qr/
```
