# Thiết kế: "LTV – Lá chắn AI"

## Mục đích
Trang web tĩnh, mở bằng mã QR trên màn hình LED ở đoạn kết Phần III (Hùng biện) của đội Trường Trung học phổ thông Lương Thế Vinh. Tên trường luôn được viết đầy đủ như vậy trên trang, thiệp và tài liệu, không viết tắt "THPT". Khán giả quét mã và dùng được ngay tại hội trường. Sau buổi thi, học sinh toàn trường vẫn dùng tiếp. Trang phải khớp với lời dẫn của Minh và Danh: "trợ lý cảnh báo ma túy núp bóng", "một chạm gọi đường dây nóng", "gửi thiệp cam kết cho bạn thân".

## Mục tiêu
- Mở nhanh trên điện thoại qua 4G hoặc wifi hội trường, chạy được khi hàng trăm người quét cùng lúc.
- Bốn phần: Hỏi trợ lý, 17 loại núp bóng, Gửi thiệp cam kết, Gọi đường dây nóng.
- Nội dung chính xác, giọng văn tiếng Việt tự nhiên, nhất quán xưng hô `mình – bạn`, và được nhà trường duyệt trước khi công bố.

## Ngoài phạm vi
- Không có chatbot gọi API, không dùng API key, không có máy chủ, không có tài khoản người dùng.
- Không lưu và không gửi đi câu hỏi hoặc tên người dùng nhập.
- Lúc chạy trang trên trình duyệt: **0 request mạng ra ngoài** (không CDN, không Google Fonts từ mạng, không API, không analytics).

## Điều tuyệt đối tránh
- Trả lời "món này an toàn" hoặc khẳng định một sản phẩm cụ thể chứa hay không chứa ma túy (chặn các cụm: `an toàn`, `không chứa ma túy`, `yên tâm sử dụng`).
- Ghi rằng trang "đối chiếu dữ liệu Bộ Công an".
- Đưa số điện thoại hay đường link chưa được xác minh (`verified: false` thì không được thành liên kết bấm được).

## Hướng đã chọn (A — Offline thông minh trên trình duyệt)
Đã cân nhắc ba hướng:
- **A (đã chọn):** trợ lý soạn sẵn, tìm câu trả lời ngay trên trình duyệt bằng thuật toán so khớp thông minh 100% offline.
- **B:** chatbot thật qua máy chủ trung gian (hybrid/proxy).
- **C:** gắn thẳng khóa Gemini trên frontend.

B và C bị loại vì điều khoản Gemini API cấm dùng cho người dưới 18 tuổi, rủi ro lộ khóa trên web tĩnh GitHub Pages, rủi ro vượt giới hạn lượt gọi/độ trễ khi cả hội trường quét cùng lúc, và nguy cơ AI tự do suy diễn sai lệch thông tin nhạy cảm hoặc gửi câu hỏi học sinh ra ngoài. Hướng A nhanh tức thì (<5ms), chịu tải vô hạn, 0 đồng chi phí, và 100% câu trả lời đều được nhà trường kiểm duyệt trước.

## Cấu trúc thư mục
```text
tool-web-ltv/
├── docs/
│   ├── 2026-12-02-la-chan-ai-design.md   # Tài liệu thiết kế (bản này)
│   ├── 2026-12-02-la-chan-ai.md          # Kế hoạch triển khai chi tiết
│   └── screens/                          # Ảnh chụp 4 khu vực ở 375px sau smoke test
├── site/                                 # Thư mục triển khai lên GitHub Pages
│   ├── index.html
│   ├── .nojekyll
│   ├── js/                               # ES modules: match.js, validate.js, card.js, app.js
│   ├── data/                             # qa.json, types.json, config.json
│   └── assets/
│       ├── logo.jpg                      # Logo trường bản chính thức
│       └── icons/                        # 7 biểu tượng SVG theo nhóm
├── qr/                                   # make_qr.py, test_qr.py, requirements.txt, out/
├── tests/                                # match.test.mjs, data.test.mjs, card.test.mjs, e2e.spec.mjs, test_prose_vi.py
└── README.md
```

## Thiết kế chi tiết

### 1. Hỏi trợ lý (`site/js/match.js`, `site/data/qa.json`)
- **Thuật toán so khớp thông minh 100% offline:**
  1. **Chuẩn hóa (`normalize`):** chữ thường, bỏ dấu tiếng Việt (gồm `đ → d`), bỏ dấu câu, gộp khoảng trắng.
  2. **Lọc từ đệm tiếng Việt (stop-words):** loại bỏ các từ đệm thông dụng (`la`, `gi`, `co`, `khong`, `ko`, `sao`, `vay`, `ban`, `em`, `minh`, `cho`, `cai`, `mon`, `nay`, `la`, `lam`, ...) trước khi tính điểm; nếu sau khi lọc không còn token nào thì giữ nguyên token gốc.
  3. **Chấm điểm theo độ phủ từ khóa (`keyword coverage`):** với mỗi `keyword` của `QAItem`, đếm số token của keyword khớp với token của query (khớp chính xác hoặc khoảng cách Levenshtein ≤ 1 với token dài ≥ 4 ký tự). Tính `score = matchedKwTokens / kwTokens.length`, lấy giá trị lớn nhất trên các `keywords` của mục đó. Nhờ vậy câu dài tự nhiên (ví dụ *"bạn em cho cái kẹo gấu lạ lắm có sao không"*) vẫn khớp đúng `"keo gau"` (`2/2 = 1.0`).
  4. **Ưu tiên độ đặc hiệu (tie-breaker):** khi các mục bằng điểm, ưu tiên mục có cụm keyword khớp nguyên chuỗi con trong query, sau đó ưu tiên keyword có nhiều token hơn (`"keo gau"` thắng `"keo"`), cuối cùng theo thứ tự trong mảng.
- **Bốn trạng thái đầu ra của `findAnswer(query, qa)`:**
  - `empty`: ô trống hoặc chỉ có khoảng trắng → hiển thị gợi ý nhập cùng các nút gợi ý nhanh (**quick chips**) cho những từ khóa phổ biến.
  - `match` (`score >= 0.75`): hiển thị câu trả lời gồm 3 phần: *Dấu hiệu nghi vấn*, *Việc nên làm*, *Nút gọi đường dây nóng* (kèm liên kết cuộn xuống thẻ tương ứng trong mục 17 loại nếu có `typeId`).
  - `suggest` (`0.45 <= score < 0.75`): hiển thị `FALLBACK_TEXT` **kèm** danh sách tối đa 3 nút *"Có phải bạn muốn hỏi..."* để người dùng chạm chọn ngay câu hỏi gần nhất.
  - `fallback` (`score < 0.45`): trả về nguyên văn: `"Mình chưa có thông tin về món này. Đừng thử. Hãy báo thầy cô/bố mẹ hoặc gọi đường dây nóng."`
- **Dữ liệu `qa.json`:** khoảng 60–80 cặp hỏi–đáp, mỗi mục có `reviewed: false` khi ở chế độ thử nghiệm, bổ sung từ đồng nghĩa/tiếng lóng/viết tắt phổ biến; mỗi loại trong 17 thẻ có ít nhất 2 câu hỏi–đáp trỏ tới qua `typeId`, phần còn lại là tình huống ứng xử thực tế.

### 2. 17 loại núp bóng (`site/data/types.json`)
- Lưới thẻ lấy từ `site/data/types.json`, phân loại theo 7 nhóm (`do-uong`, `banh-keo`, `thuoc-la`, `thao-moc`, `tem-giay`, `thuoc-vien`, `bot`) và có bộ lọc nhanh theo nhóm trên giao diện.
- Mỗi thẻ gồm: tên, hình thức ngụy trang, dấu hiệu nhận biết, tác hại, `refUrl` (nguồn `.gov.vn` hoặc báo chính thống có trích Công an/C04), `refName`, `image`, `source`, và `draft`.
- Ảnh minh họa dùng biểu tượng SVG nội bộ trong `site/assets/icons/` hoặc ảnh từ nguồn chính thống có ghi rõ `source`. Không dùng ảnh trôi nổi trên mạng.

### 3. Thiệp cam kết (`site/js/card.js`)
- Người dùng nhập tên mình và tên bạn. `cleanName` trim, loại bỏ ký tự điều khiển và cắt tối đa 30 ký tự theo grapheme (`Intl.Segmenter`). Tên thô chỉ vẽ lên canvas 1080×1350 bằng `ctx.fillText` (tự xuống dòng với độ rộng tối đa 920px), tuyệt đối không chèn vào `innerHTML`.
- Nội dung thiệp nguyên văn: `"Gửi " + to`, `"Tụi mình cùng nói không với ma túy!"`, `"– " + from`, `"LTV – Lá chắn AI · Trường Trung học phổ thông Lương Thế Vinh"` (tên rỗng mặc định là `"bạn thân"` / `"mình"`).
- Nút chia sẻ dùng `navigator.canShare({ files })` → `navigator.share` để gửi qua Zalo/Messenger; nếu trình duyệt không hỗ trợ thì tải về file `thiep-cam-ket.png`.

### 4. Gọi đường dây nóng & Chế độ xem trước (`site/data/config.json`)
- Liên kết `tel:` tới số đã xác minh trong `config.json`, kèm liên kết tới hộp thư tâm lý ẩn danh (Google Form của trường) nếu có người phụ trách.
- Bất kỳ số điện thoại hoặc link nào có `verified: false` thì không được thành liên kết bấm được (nút hotline đặt `aria-disabled="true"`, hiển thị `"Đang chờ trường xác nhận số"`, hộp thư ẩn nút).
- **Chế độ xem trước (`preview`):** hàm `computePreview(qa, types, cfg)` tự trả về `true` khi còn bất kỳ mục nào `draft: true`, `reviewed: false` hoặc `verified: false`. Khi `preview === true`, trang hiển thị dải băng trên cùng nguyên văn: `"Bản thử nghiệm – nội dung đang chờ nhà trường duyệt."` và thẻ nháp hiện nhãn `"Nháp – chờ đề cương BTC"`.
- Chân trang ghi nguyên văn: `"Nội dung tham khảo, không thay thế cơ quan chức năng."`

### 5. Hệ thống giao diện theo `ui-ux-pro-max` (Flat Design — Trust & Authority)
- **Phong cách:** Flat Design sạch, sắc nét, không dùng gradient tím/hồng kiểu AI, không dùng emoji thay icon; toàn bộ biểu tượng là SVG nội bộ trong `site/assets/icons/`.
- **Bảng màu ngữ nghĩa (CSS variables, tương phản chữ thường tối thiểu 4.5:1 theo WCAG AA):**
  - `--color-primary: #1D3C8E` (chữ trên nền chính `#FFFFFF`, tương phản > 9:1) — đồng bộ màu xanh dương đậm của logo trường và mã QR
  - `--color-accent: #F5A623` — nhấn đồ họa/viền ngọn đuốc (không đặt chữ trắng lên nền vàng)
  - `--color-shield: #15803D` — sắc xanh lá chắn an tâm
  - `--color-danger: #DC2626` (chữ trên nền đỏ `#FFFFFF`) — khu vực đường dây nóng khẩn cấp
  - `--color-bg: #F8FAFC` · `--color-card: #FFFFFF` · `--color-border: #E2E8F0`
  - `--color-text: #0F172A` · `--color-muted: #475569`
- **Typography offline:** Không tải font từ CDN; dùng system font stack hỗ trợ tiếng Việt đầy đủ dấu (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`), cỡ chữ thân `16px`, `line-height: 1.5`.
- **Mobile-first & Accessibility:**
  - Mọi vùng chạm (nút gọi hotline, quick chips, bộ lọc 7 nhóm, thẻ 17 loại, nút chia sẻ, thanh điều hướng 4 mục) đạt tối thiểu `44×44px` với khoảng cách tối thiểu `8px`.
  - Thanh điều hướng gọn 4 mục (*Hỏi trợ lý · 17 loại · Thiệp · Đường dây nóng*) cho phép chuyển khu vực bằng 1 chạm.
  - Đầy đủ `aria-label`, trạng thái `:focus-visible` rõ ràng cho điều hướng bàn phím, tôn trọng `prefers-reduced-motion: reduce`, hiệu ứng chuyển trạng thái CSS `150–200ms`, không cuộn ngang trên các kích thước `375px`, `768px`, `1024px`, `1440px`.

### 6. Mã QR nghệ thuật ổn định trên Windows (`qr/make_qr.py`)
- **Bản chính (tạo bằng code):** Dùng `segno.make(url, error='h')` với viền trắng (quiet zone) 4 module. Tự vẽ SVG (`qr/out/qr-ltv.svg`): mỗi module là chấm tròn bán kính `0.45`; ba ô định vị bo góc màu `#1D3C8E` với tâm màu `#B91C1C` (đỏ đậm từ logo trường để giữ độ tương phản cao khi thu nhỏ); xóa trắng các module vùng trung tâm và nhúng logo trường chính thức `site/assets/logo.jpg` vào giữa SVG dưới dạng `data:image/jpeg;base64,...` (bo khung trắng viền `#F5A623`, diện tích chiếm `<= 20%` diện tích mã).
- **Render PNG 4000px bằng Playwright Chromium:** Xuất `qr/out/qr-ltv-4000.png` thông qua Playwright Chromium thay cho `cairosvg` để tránh lỗi thiếu thư viện native `libcairo-2.dll` trên Windows, đảm bảo ảnh SVG được rasterize sắc nét cho Slide 7–8 và bản in.
- **Bản vẽ AI (tùy chọn, đội tự tạo):** Nếu đội muốn ảnh QR do AI vẽ (kiểu ControlNet), đội tự tạo bằng công cụ bên ngoài và chỉ dùng khi vượt qua tiêu chí kiểm tra thực tế; nếu không đạt thì dùng bản chính.
- **Tiêu chí kiểm tra:** Giải mã tự động bằng `zxing-cpp` (bản gốc, thu nhỏ 300px, làm mờ Gaussian bán kính 3 trên bản 1000px, biến dạng phối cảnh 15°) và kiểm tra thực tế bằng camera mặc định của ít nhất 3 điện thoại (iPhone và Android, có máy đời cũ) từ hàng ghế cuối hội trường nhìn lên màn LED trong điều kiện ánh sáng sân khấu. 6 biển cầm tay chỉ mang tính biểu tượng; mã để khán giả quét là mã trên LED.

## Tích hợp quy trình chất lượng văn bản (`longhang2004/vietnamese-humanizer`)
Áp dụng song song hai lớp từ dự án mã nguồn mở `longhang2004/vietnamese-humanizer` (`vietnamese-writing-skills`):
1. **Lớp 1 — Biên tập nội dung bằng 4 Agent Skills:** Dùng `humanizer-vi`, `translationese-cleaner-vi`, `grammar-checker-vi`, `style-guide-vi` làm chuẩn soạn thảo toàn bộ chữ tiếng Việt trong `qa.json`, `types.json`, `index.html` và `README.md`:
   - Văn phong tự nhiên, rõ ràng, phù hợp học sinh THPT; thống nhất đại từ xưng hô `mình – bạn`.
   - Bảo toàn sự kiện gốc từ nguồn `.gov.vn` / báo chính thống trích C04, tuyệt đối không suy diễn hoặc thêm chi tiết ngoài nguồn.
2. **Lớp 2 — Kiểm tra tự động bằng Python Linter (`vietnamese-writing-skills`):**
   - Tích hợp `vietnamese_writing_skills.cli.lint.lint_text` vào `tests/test_prose_vi.py` (chạy qua `pytest`) để quét toàn bộ văn bản trong `site/data/qa.json`, `site/data/types.json`, văn bản giao diện trong `site/index.html`, và `README.md`.
   - Mức `error` và `warning` làm **FAIL** test; mức `preference` và `heuristic` xuất báo cáo tóm tắt để rà soát thủ công.

## Kiểm thử 4 lớp & Triển khai
1. `node --test tests/` — kiểm thử logic thuần (`match.js`, `validate.js`, `card.js`).
2. `pytest tests/test_prose_vi.py` — kiểm tra văn phong, chính tả, xưng hô tiếng Việt bằng `vietnamese-humanizer`.
3. `pytest tests/test_e2e.py` — smoke test giao diện mobile `375×812` bằng Python Playwright (0 request mạng ngoài, so khớp, gợi ý `suggest`, chống XSS trên thiệp, fallback tải PNG, trạng thái `preview`/`approved`, vùng chạm/không cuộn ngang) và chụp 4 khu vực vào `docs/screens/`.
4. `pytest qr/` — kiểm tra độ bền giải mã QR nghệ thuật bằng `zxing-cpp` và `Pillow`.

Triển khai lên GitHub Pages từ thư mục `site/` để có URL cố định gắn vào `config.json -> siteUrl` và sinh lại mã QR.

## Cần trường hoặc đội cung cấp (khi chuyển từ dữ liệu mẫu sang dữ liệu thật)
1. Danh sách 17 loại theo đề cương của Ban tổ chức (BTC).
2. Số đường dây nóng đã xác minh, và thông tin hộp thư tâm lý cùng người phụ trách (nếu có).
3. Ngày thi.
4. Đường link GitHub Pages chính thức để cập nhật `siteUrl` và chạy lại `qr/make_qr.py`.
