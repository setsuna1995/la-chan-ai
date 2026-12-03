# Thiết kế: Tích đặc điểm, xem khớp với loại nào

## Vấn đề

Học sinh cầm một món đồ lạ trong tay thường không biết gọi tên nó để gõ câu hỏi. Các em lại dễ nhận ra những gì mình nhìn thấy, như "gói bột màu, vị trái cây, không có tem tiếng Việt". Công cụ này cho học sinh tích các đặc điểm quan sát được, rồi chỉ ra món đồ giống loại nào nhất trong 17 loại ma túy của trang, kèm đường dẫn tới thẻ cảnh báo.

## Mục tiêu

- Học sinh tích đặc điểm và thấy ngay tối đa 3 loại khớp nhiều nhất, mỗi loại hiện dạng "khớp x/y đặc điểm".
- Chạy hoàn toàn trên máy, không cần mạng, không dùng AI.
- Không bao giờ để học sinh hiểu kết quả thành "món này không sao".

## Ngoài phạm vi

- Triệu chứng sau khi dùng. Đưa vào sẽ biến công cụ thành chẩn đoán y tế; khi đã có người bị triệu chứng thì việc cần làm là gọi cấp cứu.
- Kết quả dạng phần trăm hoặc thanh mức độ.
- Gọi AI hay server.
- Chế độ `file://` (`offline-file-mode.js`) không có công cụ này.

## Dữ liệu: `site/data/traits.json`

```json
{
  "reviewed": false,
  "groups": [
    { "id": "dang", "label": "Món đồ trông như thế nào?", "traits": [ { "id": "bot-trang", "label": "Bột hoặc tinh thể màu trắng" } ] }
  ],
  "typeTraits": { "nuoc-vui": ["bot-mau-pha-nuoc", "vi-trai-cay"] }
}
```

- `reviewed: false` thì công cụ **bị ẩn**. Nhà trường duyệt xong đổi thành `true`.
- Mọi đặc điểm và mọi liên kết loại–đặc điểm đều rút từ trường `disguise` và `signs` đã duyệt trong `types.json`.
- Không có đặc điểm chung chung áp dụng cho mọi loại (ví dụ "được người lạ mời"). Đặc điểm như vậy không giúp phân biệt mà chỉ làm lệch thứ hạng.

### Danh sách đặc điểm (bản đề xuất, chờ duyệt)

| Nhóm | id | Nhãn hiển thị |
|---|---|---|
| Món đồ trông như thế nào? | `bot-trang` | Bột hoặc tinh thể màu trắng |
| | `tinh-the-lap-lanh` | Tinh thể trong suốt, lấp lánh như đá vụn |
| | `bot-mau-pha-nuoc` | Gói bột màu hoặc sirô để pha nước |
| | `vien-nen-mau` | Viên nén, viên nang nhiều màu in hình |
| | `chat-long-lo-nho` | Chất lỏng không màu trong lọ nhỏ |
| | `giay-in-hinh` | Miếng giấy nhỏ in hình sặc sỡ |
| | `la-thao-moc-kho` | Lá, thảo mộc khô hoặc vụn |
| | `nam` | Nấm khô hoặc tươi |
| | `nam-doi-mau` | Thịt nấm ngả xanh khi cắt hoặc dập |
| | `banh-keo` | Bánh, kẹo, sô-cô-la |
| | `tinh-dau-pod` | Lọ tinh dầu, đầu pod thuốc lá điện tử |
| | `khoi-nhua-nau` | Khối nhựa dẻo màu nâu đen |
| | `ong-tiem` | Ống tiêm, lọ dung dịch tiêm |
| Bao bì và đồ đi kèm | `khong-tem-phu` | Không nhãn mác hoặc không có tem phụ tiếng Việt |
| | `bao-bi-sac-so` | Bao bì in hình sặc sỡ, bắt mắt |
| | `tui-zip-nho` | Đựng trong túi zip, gói nhỏ |
| | `nhan-nuoc-ngoai` | Nhãn chữ nước ngoài lạ |
| | `giay-bac-chay` | Có giấy bạc cháy dở đi kèm |
| | `ong-thuy-tinh` | Có ống thủy tinh, bình tự chế đi kèm |
| Mùi, vị, cách dùng | `mui-hac-khi-dot` | Mùi hắc, khét khi đốt |
| | `vi-trai-cay` | Vị trái cây ngọt gắt như nho, xoài, dâu |
| | `vi-dang` | Vị hơi đắng lạ |
| | `ngam-tan-luoi` | Dùng bằng cách ngậm tan trên lưỡi |
| Lời quảng cáo và nguồn bán | `quang-cao-khong-mui` | Được quảng cáo là không mùi |
| | `quang-cao-thu-gian` | Được quảng cáo giúp thư giãn, hưng phấn, ngủ ngon |
| | `mua-qua-mang` | Bán trôi nổi qua mạng |
| | `pha-vao-do-uong` | Bị pha lén vào đồ uống |
| | `khong-don-bac-si` | Thuốc không có đơn bác sĩ |

### Gắn đặc điểm cho 17 loại (bản đề xuất, chờ duyệt)

| Loại | Đặc điểm |
|---|---|
| `thuoc-phien` | khoi-nhua-nau, mui-hac-khi-dot, khong-tem-phu |
| `cay-can-sa` | la-thao-moc-kho, mui-hac-khi-dot, tinh-dau-pod |
| `la-khat` | la-thao-moc-kho, khong-tem-phu, tui-zip-nho, quang-cao-thu-gian |
| `nam-psilocybe` | nam, nam-doi-mau |
| `cocaine` | bot-trang, tui-zip-nho, khong-tem-phu |
| `morphine` | ong-tiem, khong-don-bac-si |
| `heroin` | bot-trang, tui-zip-nho, giay-bac-chay |
| `methamphetamine` | tinh-the-lap-lanh, ong-thuy-tinh, pha-vao-do-uong |
| `ketamine` | bot-trang, tui-zip-nho, vi-dang, pha-vao-do-uong |
| `mdma` | vien-nen-mau, tui-zip-nho |
| `fentanyl` | bot-trang, chat-long-lo-nho, khong-don-bac-si |
| `lsd` | giay-in-hinh, ngam-tan-luoi |
| `nuoc-bien-ghb` | chat-long-lo-nho, bot-trang, khong-tem-phu, pha-vao-do-uong |
| `nuoc-vui` | bot-mau-pha-nuoc, vi-trai-cay, bao-bi-sac-so, khong-tem-phu, mua-qua-mang |
| `banh-luoi` | banh-keo, nhan-nuoc-ngoai, quang-cao-thu-gian |
| `etomidate` | tinh-dau-pod, quang-cao-khong-mui, quang-cao-thu-gian, khong-tem-phu |
| `can-sa-tong-hop` | la-thao-moc-kho, tui-zip-nho, bao-bi-sac-so, tinh-dau-pod, mui-hac-khi-dot |

## Cách tính: `site/js/traits.js`

```js
// selected: Set<traitId>; typeTraits: { [typeId]: traitId[] }
// → [{ typeId, matched: traitId[], total }] tối đa 3 mục, chỉ gồm mục có matched.length ≥ 1
export function scoreTraits(selected, typeTraits) { ... }
```

- Xếp theo số đặc điểm khớp giảm dần. Bằng nhau thì xếp theo tỷ lệ `matched / total` giảm dần. Vẫn bằng thì giữ thứ tự trong `typeTraits`.
- Hằng số `MAX_TRAIT_RESULTS = 3`.

## Giao diện: trong mục Hỏi trợ lý

- Ngay dưới các chip gợi ý, thêm `<details id="trait-checker">` với tiêu đề "Không biết gọi tên? Tích đặc điểm thay vì gõ". Nội dung được dựng bằng JS từ `traits.json` lúc nạp trang. Nếu `reviewed` là `false` thì không dựng gì và giữ `hidden`.
- Mỗi nhóm là một `<fieldset>` có `<legend>`. Mỗi đặc điểm là `<label>` bọc `<input type="checkbox">`, vùng bấm cao tối thiểu 44px.
- Kết quả nằm trong `<div aria-live="polite">`, cập nhật mỗi khi có sự kiện `change`.
  - Chưa tích gì: "Tích những gì bạn nhìn thấy để xem món đồ giống loại nào."
  - Có kết quả: mỗi loại hiện tên (`types.json` → `name`), "Khớp x/y đặc điểm", danh sách đặc điểm đã khớp, và nút "Xem thẻ cảnh báo" gọi `scrollToTypeCard(typeId)` có sẵn.
  - Không khớp loại nào: "Chưa khớp loại nào trong danh sách."
- **Luôn hiện, do code viết cố định:** "Không khớp loại nào không có nghĩa là món đồ vô hại. Đừng thử và hãy báo thầy cô, bố mẹ hoặc gọi đường dây nóng."
- Nút "Bỏ chọn tất cả" để xóa hết các ô đã tích.
- Chèn chữ bằng `textContent` (helper `el()` có sẵn), không dùng `innerHTML`.
- Tách logic dựng giao diện vào `site/js/trait-checker.js` để `app.js` (đã hơn 1.000 dòng) chỉ thêm một lệnh gọi.

## Kiểm thử

- `tests/traits.test.mjs`:
  - `scoreTraits`: không tích gì trả mảng rỗng; xếp đúng theo số khớp rồi tỷ lệ; tối đa 3 mục; bỏ mục không khớp đặc điểm nào.
  - Dữ liệu thật: mọi khóa trong `typeTraits` có trong `types.json`, và đủ cả 17 loại; mọi id đặc điểm được gắn đều có trong `groups`; mỗi loại có ít nhất 2 đặc điểm; không có 2 loại nào bị gắn trùng hoàn toàn; không có đặc điểm nào không được loại nào dùng.
  - Kịch bản: tích `bot-mau-pha-nuoc` và `vi-trai-cay` thì `nuoc-vui` đứng đầu; tích `giay-in-hinh` thì `lsd` đứng đầu; tích `bot-trang` và `giay-bac-chay` thì `heroin` đứng đầu.
- `validate.js`: thêm `validateTraits(traits, types)` dùng chung cho test và kiểm tra nhãn không chứa cụm từ cấm. Test dữ liệu không đòi `reviewed: true` cho tới khi nhà trường duyệt.
- Văn phong: thêm nhãn trong `traits.json` vào `tests/test_prose_vi.py`.
- Trình duyệt: với `reviewed: false` thì công cụ không hiện. Bật `reviewed: true` trong test (sửa dữ liệu qua `page.route`) rồi tích, kiểm tra kết quả, kiểm tra câu cảnh báo luôn hiện, bấm "Xem thẻ cảnh báo" thì cuộn tới đúng thẻ.

## Rủi ro

| Rủi ro | Cách xử lý |
|---|---|
| Học sinh coi "không khớp" là "an toàn" | Câu cảnh báo cố định luôn hiện, kể cả khi có kết quả |
| Gắn đặc điểm sai hoặc thiếu làm kết quả lệch | Bảng gắn nằm trong spec để nhà trường duyệt; công cụ ẩn khi chưa duyệt; test chặn các lỗi cấu trúc |
| Nhiều loại cùng có "bột trắng" nên khó phân biệt | Hiện tối đa 3 loại kèm đặc điểm đã khớp, không khẳng định chỉ một loại |
