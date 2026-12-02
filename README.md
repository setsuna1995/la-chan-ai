# Trường Trung học phổ thông Lương Thế Vinh (LTV) – Lá chắn AI

Trang web tĩnh hỗ trợ học sinh Trường Trung học phổ thông Lương Thế Vinh tra cứu nhanh dấu hiệu ma túy núp bóng, xem danh mục 17 loại ngụy trang phổ biến, gửi thiệp cam kết cho bạn thân và chạm gọi đường dây nóng. Toàn bộ phần hỏi đáp chạy trực tiếp trên trình duyệt, không gửi dữ liệu người dùng ra ngoài.

## Chạy thử trên máy cá nhân

Khởi động máy chủ tĩnh cho thư mục nguồn bằng lệnh sau.

```bash
python -m http.server -d site 8080
```

Sau khi chạy lệnh trên, bạn mở trình duyệt tại địa chỉ `http://127.0.0.1:8080` để xem trước toàn bộ giao diện.

## Tạo kho lưu trữ GitHub và bật GitHub Pages

1. Tạo một kho lưu trữ công khai mới trên GitHub và đẩy mã nguồn từ nhánh `main` lên kho lưu trữ đó.
2. Mở mục **Settings → Pages** trên trang cấu hình của kho lưu trữ.
3. Trong phần **Build and deployment → Source**, chọn **GitHub Actions** rồi dùng mẫu **Deploy static content to Pages** trỏ tới thư mục `site` (hoặc xuất bản nội dung thư mục này lên nhánh `gh-pages`).
4. Khi GitHub cấp đường dẫn chính thức (ví dụ `https://ten-tai-khoan.github.io/la-chan-ai/`), bạn cập nhật trường `siteUrl` trong tệp cấu hình `site/data/config.json` rồi sinh lại mã QR theo hướng dẫn bên dưới.

## Thay dữ liệu thật

Dải băng `"Bản thử nghiệm – nội dung đang chờ nhà trường duyệt."` chỉ tự động tắt khi tất cả mục bên dưới đã hoàn tất (hàm `computePreview` trả về giá trị đúng mức đã duyệt). Logo chính thức của trường đã được tích hợp sẵn trong thư mục tài nguyên ảnh.

- [ ] **17 loại núp bóng (tệp `site/data/types.json`):** Đối chiếu theo đề cương của Ban tổ chức (BTC), chỉnh sửa thông tin nếu cần và đổi từng mục từ bản nháp sang trạng thái chính thức (`draft` đặt thành `false` ở mỗi thẻ).
- [ ] **Ảnh minh họa 17 loại (tệp `site/data/types.json`):** Dùng biểu tượng theo nhóm có sẵn hoặc bổ sung ảnh từ nguồn chính thống kèm đầy đủ đường dẫn ảnh và tên nguồn.
- [ ] **Bộ câu hỏi–đáp (tệp `site/data/qa.json`):** Rà soát cùng thầy cô và đổi từng mục sang trạng thái đã duyệt (`reviewed` đặt thành `true` ở mỗi câu).
- [ ] **Số đường dây nóng (tệp `site/data/config.json`):** Điền số điện thoại đã xác minh vào trường `number` rồi đổi cờ `verified` thành `true` trong cấu hình.
- [ ] **Hộp thư tâm lý ẩn danh (tệp `site/data/config.json`):** Điền đường dẫn biểu mẫu vào trường `url` rồi đổi cờ `verified` thành `true` trong cấu hình.
- [ ] **Đường dẫn trang (tệp `site/data/config.json`):** Cập nhật trường `siteUrl` bằng đường dẫn GitHub Pages thật của đội.

Sau mỗi lần chỉnh sửa dữ liệu, hãy chạy lại hai lệnh kiểm tra an toàn nội dung và văn phong tiếng Việt bên dưới.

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
