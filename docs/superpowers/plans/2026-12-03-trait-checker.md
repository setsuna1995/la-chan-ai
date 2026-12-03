# Tích đặc điểm, xem khớp với loại nào — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Thêm vào mục Hỏi trợ lý một công cụ cho học sinh tích các đặc điểm quan sát được, rồi hiện tối đa 3 loại ma túy khớp nhiều nhất dạng "khớp x/y đặc điểm".

**Architecture:** Dữ liệu đặc điểm nằm trong `site/data/traits.json`, được kiểm tra bằng `validateTraits` trong `validate.js`. Hàm thuần `scoreTraits` (`site/js/traits.js`) đếm số đặc điểm khớp. Module `site/js/trait-checker.js` dựng giao diện trong `<details id="trait-checker">`, và chỉ hiện khi `traits.reviewed === true`. `app.js` chỉ nạp thêm file dữ liệu và gọi `setupTraitChecker`.

**Tech Stack:** JavaScript ES modules thuần, `node:test` (Node 20), pytest + Playwright, linter văn phong `vietnamese_writing_skills`.

**Spec:** `docs/superpowers/specs/2026-12-03-trait-checker-design.md`

## Global Constraints

- Không dùng AI, không gọi server. Công cụ chạy hoàn toàn trên máy.
- Kết quả chỉ hiện dạng "Khớp x/y đặc điểm", không dùng phần trăm, tối đa 3 loại.
- Câu cảnh báo luôn hiện, chép nguyên văn: "Không khớp loại nào không có nghĩa là món đồ vô hại. Đừng thử và hãy báo thầy cô, bố mẹ hoặc gọi đường dây nóng."
- `traits.json` có `"reviewed": false` thì công cụ giữ `hidden`. Plan này **không** đổi trường đó thành `true`; việc đó chờ nhà trường duyệt.
- Chèn chữ bằng `textContent`, không dùng `innerHTML`. Ô tích là `<input type="checkbox">` thật, vùng bấm cao tối thiểu 44px.
- Các file trong repo dùng xuống dòng CRLF. Khi thay thế chuỗi bằng script, phải xử lý được cả CRLF lẫn LF. Dùng công cụ Edit thì không cần lo việc này.
- Không sửa `site/js/offline-file-mode.js`.
- Commit message tiếng Anh, động từ hiện tại, không có dòng "Co-Authored-By" hay "Generated with". Mỗi commit chỉ `git add` đúng các file của task đó.
- Chạy test: `node --test tests/` và `python -m pytest tests/ -q`.

## File Structure

| File | Trạng thái | Trách nhiệm |
|---|---|---|
| `site/data/traits.json` | Tạo | 4 nhóm với 28 đặc điểm, và bảng gắn đặc điểm cho 17 loại |
| `site/js/validate.js` | Sửa | Thêm `validateTraits` và hằng `MIN_TRAITS_PER_TYPE` |
| `site/js/traits.js` | Tạo | `scoreTraits`, `MAX_TRAIT_RESULTS` |
| `site/js/trait-checker.js` | Tạo | `setupTraitChecker` dựng giao diện và cập nhật kết quả |
| `site/js/app.js` | Sửa | Nạp `traits.json`, gọi `setupTraitChecker` |
| `site/index.html` | Sửa | Thêm khung `<details id="trait-checker">` |
| `site/css/styles.css` | Sửa | Style cho công cụ |
| `tests/traits.test.mjs` | Tạo | Test hàm tính khớp, hàm kiểm tra dữ liệu và dữ liệu thật |
| `tests/test_prose_vi.py` | Sửa | Lint văn phong các nhãn trong `traits.json` |
| `tests/test_e2e.py` | Sửa | Test công cụ trên trình duyệt |

---

### Task 1: Dữ liệu đặc điểm và hàm kiểm tra dữ liệu

**Files:**
- Create: `site/data/traits.json`
- Modify: `site/js/validate.js` (thêm hằng ngay trước `export const BANNED_SAFETY_PHRASES`, thêm hàm vào cuối file)
- Create: `tests/traits.test.mjs`
- Modify: `tests/test_prose_vi.py` (trong `test_qa_and_types_vietnamese_prose`)

**Interfaces:**
- Consumes: `checkForbiddenText` (hàm nội bộ đã có trong `validate.js`), `site/data/types.json`.
- Produces:
  - `validateTraits(traits, types) → string[]` (mảng rỗng nghĩa là hợp lệ).
  - Định dạng `traits.json`: `{ reviewed: boolean, groups: [{ id, label, traits: [{ id, label }] }], typeTraits: { [typeId]: traitId[] } }`.

- [ ] **Step 1: Viết test hỏng**

Tạo `tests/traits.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { validateTraits } from '../site/js/validate.js';

const readJson = (name) => JSON.parse(fs.readFileSync(new URL(`../site/data/${name}`, import.meta.url), 'utf8'));
const TRAITS = readJson('traits.json');
const TYPES = readJson('types.json');

test('dữ liệu thật: traits.json hợp lệ và khớp 17 loại', () => {
  assert.deepEqual(validateTraits(TRAITS, TYPES), []);
});

test('validateTraits bắt lỗi cấu trúc', () => {
  const broken = {
    reviewed: 'no',
    groups: [{ id: 'g', label: 'Nhóm', traits: [{ id: 't1', label: 'Một' }, { id: 't1', label: 'Trùng' }, { id: 't2', label: 'Không ai dùng' }] }],
    typeTraits: { a: ['t1', 'khong-co'], b: ['t1', 'khong-co'], c: ['t1'] }
  };
  const errors = validateTraits(broken, [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }]).join('\n');
  for (const part of ['reviewed', 'trùng id', 'không tồn tại "khong-co"', 'trùng hoàn toàn', 'ít nhất', '"d" chưa được gắn', '"t2" không được loại nào dùng']) {
    assert.ok(errors.includes(part), `thiếu lỗi: ${part}\n${errors}`);
  }
});
```

- [ ] **Step 2: Chạy test để xác nhận đang hỏng**

Run: `node --test tests/traits.test.mjs`
Expected: FAIL, `validateTraits` không được export.

- [ ] **Step 3: Tạo `site/data/traits.json`**

Nội dung chép đúng hai bảng trong spec:

```json
{
  "reviewed": false,
  "groups": [
    {
      "id": "dang",
      "label": "Món đồ trông như thế nào?",
      "traits": [
        {
          "id": "bot-trang",
          "label": "Bột hoặc tinh thể màu trắng"
        },
        {
          "id": "tinh-the-lap-lanh",
          "label": "Tinh thể trong suốt, lấp lánh như đá vụn"
        },
        {
          "id": "bot-mau-pha-nuoc",
          "label": "Gói bột màu hoặc sirô để pha nước"
        },
        {
          "id": "vien-nen-mau",
          "label": "Viên nén, viên nang nhiều màu in hình"
        },
        {
          "id": "chat-long-lo-nho",
          "label": "Chất lỏng không màu trong lọ nhỏ"
        },
        {
          "id": "giay-in-hinh",
          "label": "Miếng giấy nhỏ in hình sặc sỡ"
        },
        {
          "id": "la-thao-moc-kho",
          "label": "Lá, thảo mộc khô hoặc vụn"
        },
        {
          "id": "nam",
          "label": "Nấm khô hoặc tươi"
        },
        {
          "id": "nam-doi-mau",
          "label": "Thịt nấm ngả xanh khi cắt hoặc dập"
        },
        {
          "id": "banh-keo",
          "label": "Bánh, kẹo, sô-cô-la"
        },
        {
          "id": "tinh-dau-pod",
          "label": "Lọ tinh dầu, đầu pod thuốc lá điện tử"
        },
        {
          "id": "khoi-nhua-nau",
          "label": "Khối nhựa dẻo màu nâu đen"
        },
        {
          "id": "ong-tiem",
          "label": "Ống tiêm, lọ dung dịch tiêm"
        }
      ]
    },
    {
      "id": "bao-bi",
      "label": "Bao bì và đồ đi kèm",
      "traits": [
        {
          "id": "khong-tem-phu",
          "label": "Không nhãn mác hoặc không có tem phụ tiếng Việt"
        },
        {
          "id": "bao-bi-sac-so",
          "label": "Bao bì in hình sặc sỡ, bắt mắt"
        },
        {
          "id": "tui-zip-nho",
          "label": "Đựng trong túi zip, gói nhỏ"
        },
        {
          "id": "nhan-nuoc-ngoai",
          "label": "Nhãn chữ nước ngoài lạ"
        },
        {
          "id": "giay-bac-chay",
          "label": "Có giấy bạc cháy dở đi kèm"
        },
        {
          "id": "ong-thuy-tinh",
          "label": "Có ống thủy tinh, bình tự chế đi kèm"
        }
      ]
    },
    {
      "id": "mui-vi",
      "label": "Mùi, vị, cách dùng",
      "traits": [
        {
          "id": "mui-hac-khi-dot",
          "label": "Mùi hắc, khét khi đốt"
        },
        {
          "id": "vi-trai-cay",
          "label": "Vị trái cây ngọt gắt như nho, xoài, dâu"
        },
        {
          "id": "vi-dang",
          "label": "Vị hơi đắng lạ"
        },
        {
          "id": "ngam-tan-luoi",
          "label": "Dùng bằng cách ngậm tan trên lưỡi"
        }
      ]
    },
    {
      "id": "quang-cao",
      "label": "Lời quảng cáo và nguồn bán",
      "traits": [
        {
          "id": "quang-cao-khong-mui",
          "label": "Được quảng cáo là không mùi"
        },
        {
          "id": "quang-cao-thu-gian",
          "label": "Được quảng cáo giúp thư giãn, hưng phấn, ngủ ngon"
        },
        {
          "id": "mua-qua-mang",
          "label": "Bán trôi nổi qua mạng"
        },
        {
          "id": "pha-vao-do-uong",
          "label": "Bị pha lén vào đồ uống"
        },
        {
          "id": "khong-don-bac-si",
          "label": "Thuốc không có đơn bác sĩ"
        }
      ]
    }
  ],
  "typeTraits": {
    "thuoc-phien": [
      "khoi-nhua-nau",
      "mui-hac-khi-dot",
      "khong-tem-phu"
    ],
    "cay-can-sa": [
      "la-thao-moc-kho",
      "mui-hac-khi-dot",
      "tinh-dau-pod"
    ],
    "la-khat": [
      "la-thao-moc-kho",
      "khong-tem-phu",
      "tui-zip-nho",
      "quang-cao-thu-gian"
    ],
    "nam-psilocybe": [
      "nam",
      "nam-doi-mau"
    ],
    "cocaine": [
      "bot-trang",
      "tui-zip-nho",
      "khong-tem-phu"
    ],
    "morphine": [
      "ong-tiem",
      "khong-don-bac-si"
    ],
    "heroin": [
      "bot-trang",
      "tui-zip-nho",
      "giay-bac-chay"
    ],
    "methamphetamine": [
      "tinh-the-lap-lanh",
      "ong-thuy-tinh",
      "pha-vao-do-uong"
    ],
    "ketamine": [
      "bot-trang",
      "tui-zip-nho",
      "vi-dang",
      "pha-vao-do-uong"
    ],
    "mdma": [
      "vien-nen-mau",
      "tui-zip-nho"
    ],
    "fentanyl": [
      "bot-trang",
      "chat-long-lo-nho",
      "khong-don-bac-si"
    ],
    "lsd": [
      "giay-in-hinh",
      "ngam-tan-luoi"
    ],
    "nuoc-bien-ghb": [
      "chat-long-lo-nho",
      "bot-trang",
      "khong-tem-phu",
      "pha-vao-do-uong"
    ],
    "nuoc-vui": [
      "bot-mau-pha-nuoc",
      "vi-trai-cay",
      "bao-bi-sac-so",
      "khong-tem-phu",
      "mua-qua-mang"
    ],
    "banh-luoi": [
      "banh-keo",
      "nhan-nuoc-ngoai",
      "quang-cao-thu-gian"
    ],
    "etomidate": [
      "tinh-dau-pod",
      "quang-cao-khong-mui",
      "quang-cao-thu-gian",
      "khong-tem-phu"
    ],
    "can-sa-tong-hop": [
      "la-thao-moc-kho",
      "tui-zip-nho",
      "bao-bi-sac-so",
      "tinh-dau-pod",
      "mui-hac-khi-dot"
    ]
  }
}
```

- [ ] **Step 4: Thêm `validateTraits` vào `site/js/validate.js`**

Ngay trước dòng `export const BANNED_SAFETY_PHRASES = [`, thêm:

```js
const MIN_TRAITS_PER_TYPE = 2;
```

Thêm vào cuối file:

```js
/**
 * Kiểm tra traits.json: nhóm, đặc điểm và bảng gắn đặc điểm cho từng loại ma túy.
 */
export function validateTraits(traits, types = []) {
  const errors = [];
  if (typeof traits?.reviewed !== 'boolean') errors.push('traits.reviewed phải là boolean');
  const groups = Array.isArray(traits?.groups) ? traits.groups : [];
  if (groups.length === 0) errors.push('traits.groups phải là mảng không rỗng');

  const traitIds = new Set();
  for (const group of groups) {
    if (!group?.id || !group?.label) errors.push(`nhóm thiếu id hoặc label: ${JSON.stringify(group)}`);
    for (const trait of Array.isArray(group?.traits) ? group.traits : []) {
      if (!trait?.id || !trait?.label) errors.push(`đặc điểm thiếu id hoặc label trong nhóm ${group?.id}`);
      else if (traitIds.has(trait.id)) errors.push(`trùng id đặc điểm "${trait.id}"`);
      else traitIds.add(trait.id);
      checkForbiddenText(trait?.label, `traits.${trait?.id}`, errors);
    }
  }

  const typeTraits = traits?.typeTraits || {};
  const typeIds = new Set(types.map((t) => t.id));
  for (const id of typeIds) {
    if (!typeTraits[id]) errors.push(`loại "${id}" chưa được gắn đặc điểm`);
  }
  const used = new Set();
  const signatures = new Map();
  for (const [typeId, ids] of Object.entries(typeTraits)) {
    if (!typeIds.has(typeId)) errors.push(`typeTraits có loại không tồn tại "${typeId}"`);
    if (!Array.isArray(ids) || ids.length < MIN_TRAITS_PER_TYPE) {
      errors.push(`loại "${typeId}" cần ít nhất ${MIN_TRAITS_PER_TYPE} đặc điểm`);
      continue;
    }
    for (const id of ids) {
      if (!traitIds.has(id)) errors.push(`loại "${typeId}" gắn đặc điểm không tồn tại "${id}"`);
      used.add(id);
    }
    const signature = [...ids].sort().join(',');
    if (signatures.has(signature)) errors.push(`loại "${typeId}" trùng hoàn toàn đặc điểm với "${signatures.get(signature)}"`);
    signatures.set(signature, typeId);
  }
  for (const id of traitIds) {
    if (!used.has(id)) errors.push(`đặc điểm "${id}" không được loại nào dùng`);
  }
  return errors;
}
```

- [ ] **Step 5: Chạy test**

Run: `node --test tests/`
Expected: PASS toàn bộ.

- [ ] **Step 6: Thêm lint văn phong cho nhãn đặc điểm**

Trong `tests/test_prose_vi.py`, hàm `test_qa_and_types_vietnamese_prose`, ngay sau vòng lặp `for item in qa:` (trước khối `# Kiểm tra tính nhất quán xưng hô`), thêm:

```python
    traits = json.loads((ROOT / "site" / "data" / "traits.json").read_text(encoding="utf-8"))
    trait_text = "\n".join(
        [group["label"] for group in traits["groups"]]
        + [trait["label"] for group in traits["groups"] for trait in group["traits"]]
    )
    b, a = _check_block("traits", trait_text)
    all_blockers.extend(b)
    all_advisories.extend(a)
```

Run: `python -m pytest tests/test_prose_vi.py -q`
Expected: PASS. (Khi lập plan, các nhãn này đã chạy qua linter và không có lỗi.)

- [ ] **Step 7: Commit**

```bash
git add site/data/traits.json site/js/validate.js tests/traits.test.mjs tests/test_prose_vi.py
git commit -m "feat: add trait data for the self-check tool with validation"
```

---

### Task 2: Hàm tính khớp `scoreTraits`

**Files:**
- Create: `site/js/traits.js`
- Modify: `tests/traits.test.mjs`

**Interfaces:**
- Consumes: `traits.json` (Task 1).
- Produces: `scoreTraits(selected: Set<string>, typeTraits: Record<string, string[]>) → Array<{ typeId: string, matched: string[], total: number }>`. Tối đa `MAX_TRAIT_RESULTS = 3` mục, chỉ gồm mục có `matched.length ≥ 1`. Xếp theo số khớp giảm dần, rồi tỷ lệ `matched/total` giảm dần, rồi thứ tự trong `typeTraits`.

- [ ] **Step 1: Viết test hỏng**

Thêm vào đầu `tests/traits.test.mjs`, ngay dưới các dòng import:

```js
import { scoreTraits, MAX_TRAIT_RESULTS } from '../site/js/traits.js';
```

Thêm vào cuối file:

```js
const SAMPLE = {
  a: ['x', 'y', 'z'],
  b: ['x', 'y'],
  c: ['x'],
  d: ['w', 'x', 'y', 'z']
};

test('scoreTraits: không tích gì → mảng rỗng', () => {
  assert.deepEqual(scoreTraits(new Set(), SAMPLE), []);
});

test('scoreTraits: xếp theo số khớp, rồi tỷ lệ khớp, tối đa 3 mục', () => {
  const res = scoreTraits(new Set(['x', 'y']), SAMPLE);
  assert.equal(res.length, MAX_TRAIT_RESULTS);
  assert.deepEqual(res.map((r) => r.typeId), ['b', 'a', 'd']);
  assert.deepEqual(res[0], { typeId: 'b', matched: ['x', 'y'], total: 2 });
});

test('scoreTraits: bỏ loại không khớp đặc điểm nào', () => {
  assert.deepEqual(scoreTraits(new Set(['w']), SAMPLE).map((r) => r.typeId), ['d']);
});

test('dữ liệu thật: các kịch bản tích đặc điểm ra đúng loại đứng đầu', () => {
  const top = (ids) => scoreTraits(new Set(ids), TRAITS.typeTraits)[0]?.typeId;
  assert.equal(top(['bot-mau-pha-nuoc', 'vi-trai-cay']), 'nuoc-vui');
  assert.equal(top(['giay-in-hinh']), 'lsd');
  assert.equal(top(['bot-trang', 'giay-bac-chay']), 'heroin');
  assert.equal(top(['tinh-dau-pod', 'quang-cao-khong-mui']), 'etomidate');
});
```

- [ ] **Step 2: Chạy test để xác nhận đang hỏng**

Run: `node --test tests/traits.test.mjs`
Expected: FAIL, `Cannot find module '../site/js/traits.js'`.

- [ ] **Step 3: Tạo `site/js/traits.js`**

```js
export const MAX_TRAIT_RESULTS = 3;

/**
 * Đếm số đặc điểm đã tích khớp với từng loại; trả tối đa 3 loại khớp nhiều nhất.
 * selected: Set các id đặc điểm; typeTraits: { [typeId]: id đặc điểm[] }.
 */
export function scoreTraits(selected, typeTraits) {
  return Object.entries(typeTraits)
    .map(([typeId, traitIds], order) => ({
      typeId,
      matched: traitIds.filter((id) => selected.has(id)),
      total: traitIds.length,
      order
    }))
    .filter((r) => r.matched.length > 0)
    .sort(
      (a, b) =>
        b.matched.length - a.matched.length ||
        b.matched.length / b.total - a.matched.length / a.total ||
        a.order - b.order
    )
    .slice(0, MAX_TRAIT_RESULTS)
    .map(({ typeId, matched, total }) => ({ typeId, matched, total }));
}
```

- [ ] **Step 4: Chạy test**

Run: `node --test tests/`
Expected: PASS toàn bộ.

- [ ] **Step 5: Commit**

```bash
git add site/js/traits.js tests/traits.test.mjs
git commit -m "feat: add trait scoring for the self-check tool"
```

---

### Task 3: Giao diện trong mục Hỏi trợ lý

**Files:**
- Create: `site/js/trait-checker.js`
- Modify: `site/index.html` (ngay trước `<div id="assistant-hint" class="hint-box">`)
- Modify: `site/js/app.js` (import ở đầu file, `Promise.all` trong `init()`)
- Modify: `site/css/styles.css` (ngay trước khối `.hint-box {` đầy đủ đầu tiên, khoảng dòng 1482)
- Modify: `tests/test_e2e.py` (thêm một hàm test mới ở cuối file)

**Interfaces:**
- Consumes: `scoreTraits` (Task 2), `traits.json` (Task 1), `scrollToTypeCard(typeId)` có sẵn trong `app.js`, các thẻ loại có id `type-<typeId>`.
- Produces: `setupTraitChecker({ traits, types, onShowType })`. Hàm không làm gì khi không có `#trait-checker` hoặc khi `traits.reviewed !== true`.

- [ ] **Step 1: Viết test e2e hỏng**

Thêm vào cuối `tests/test_e2e.py`:

```python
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
```

- [ ] **Step 2: Chạy test để xác nhận đang hỏng**

Run: `python -m pytest tests/test_e2e.py -q -k trait_checker`
Expected: FAIL, timeout khi chờ `#trait-checker:not([hidden])`.

- [ ] **Step 3: Thêm khung vào `site/index.html`**

Ngay trước dòng `<div id="assistant-hint" class="hint-box">`, thêm (giữ thụt lề 10 khoảng trắng như các dòng xung quanh):

```html
          <details id="trait-checker" class="trait-checker" hidden>
            <summary>Không biết gọi tên? Tích đặc điểm thay vì gõ</summary>
            <div class="trait-body"></div>
          </details>

```

- [ ] **Step 4: Tạo `site/js/trait-checker.js`**

```js
import { scoreTraits } from './traits.js';

const EMPTY_TEXT = 'Tích những gì bạn nhìn thấy để xem món đồ giống loại nào.';
const NO_MATCH_TEXT = 'Chưa khớp loại nào trong danh sách.';
const WARNING_TEXT =
  'Không khớp loại nào không có nghĩa là món đồ vô hại. Đừng thử và hãy báo thầy cô, bố mẹ hoặc gọi đường dây nóng.';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function buildGroup(group) {
  const fieldset = el('fieldset', 'trait-group');
  fieldset.appendChild(el('legend', null, group.label));
  for (const trait of group.traits) {
    const label = el('label', 'trait-option');
    const box = el('input');
    box.type = 'checkbox';
    box.value = trait.id;
    label.appendChild(box);
    label.appendChild(el('span', null, trait.label));
    fieldset.appendChild(label);
  }
  return fieldset;
}

function renderResults(container, results, labels, onShowType) {
  container.replaceChildren();
  for (const { typeId, matched, total } of results) {
    const card = el('div', 'trait-result');
    const head = el('div', 'trait-result-head');
    head.appendChild(el('strong', null, labels.types.get(typeId) || typeId));
    head.appendChild(el('span', 'trait-result-score', `Khớp ${matched.length}/${total} đặc điểm`));
    card.appendChild(head);
    card.appendChild(el('p', 'trait-result-matched', matched.map((id) => labels.traits.get(id)).join(' · ')));
    const btn = el('button', 'btn btn-secondary trait-result-btn', 'Xem thẻ cảnh báo');
    btn.type = 'button';
    btn.addEventListener('click', () => onShowType(typeId));
    card.appendChild(btn);
    container.appendChild(card);
  }
}

/**
 * Dựng công cụ tích đặc điểm trong #trait-checker; giữ ẩn khi traits.json chưa được duyệt.
 */
export function setupTraitChecker({ traits, types, onShowType }) {
  const root = document.getElementById('trait-checker');
  if (!root || traits?.reviewed !== true) return;

  const labels = {
    types: new Map(types.map((t) => [t.id, t.name])),
    traits: new Map(traits.groups.flatMap((g) => g.traits.map((t) => [t.id, t.label])))
  };
  const form = el('form', 'trait-form');
  for (const group of traits.groups) form.appendChild(buildGroup(group));

  const status = el('div', 'trait-status');
  status.setAttribute('aria-live', 'polite');
  const message = el('p', 'trait-message', EMPTY_TEXT);
  const results = el('div', 'trait-results');
  status.append(message, results, el('p', 'trait-warning', WARNING_TEXT));

  const resetBtn = el('button', 'btn btn-ghost trait-reset', 'Bỏ chọn tất cả');
  resetBtn.type = 'reset';
  form.appendChild(resetBtn);

  const update = () => {
    const selected = new Set([...form.querySelectorAll('input:checked')].map((box) => box.value));
    const scored = scoreTraits(selected, traits.typeTraits);
    message.textContent = selected.size === 0 ? EMPTY_TEXT : scored.length === 0 ? NO_MATCH_TEXT : '';
    message.hidden = !message.textContent;
    renderResults(results, scored, labels, onShowType);
  };
  form.addEventListener('change', update);
  form.addEventListener('reset', () => setTimeout(update));

  root.querySelector('.trait-body').append(form, status);
  root.hidden = false;
}
```

- [ ] **Step 5: Gọi từ `site/js/app.js`**

Sau dòng `import { CARD_THEMES, cleanName, cardLines, drawCard } from './card.js';`, thêm:

```js
import { setupTraitChecker } from './trait-checker.js';
```

Trong `init()`, thay khối:

```js
  const [qa, types, cfg] = await Promise.all([
    fetch('./data/qa.json').then((r) => r.json()),
    fetch('./data/types.json').then((r) => r.json()),
    fetch('./data/config.json').then((r) => r.json())
  ]);
```

bằng:

```js
  const [qa, types, cfg, traits] = await Promise.all([
    fetch('./data/qa.json').then((r) => r.json()),
    fetch('./data/types.json').then((r) => r.json()),
    fetch('./data/config.json').then((r) => r.json()),
    fetch('./data/traits.json').then((r) => r.json())
  ]);
  setupTraitChecker({ traits, types, onShowType: scrollToTypeCard });
```

- [ ] **Step 6: Thêm CSS**

Trong `site/css/styles.css`, ngay trước khối `.hint-box {` đầy đủ đầu tiên (khoảng dòng 1482; **không phải** dòng một-dòng `.hint-box { align-items: center; }` ở khoảng dòng 3789), thêm:

```css
.trait-checker {
  margin-top: 14px;
  border: 1px solid var(--line);
  border-radius: var(--r-md);
  background: #fff;
}

.trait-checker > summary {
  min-height: 48px;
  padding: 12px 15px;
  font-weight: 700;
  color: var(--ink);
  cursor: pointer;
}

.trait-body {
  padding: 0 15px 15px;
}

.trait-group {
  margin: 0 0 12px;
  padding: 0;
  border: 0;
}

.trait-group legend {
  margin-bottom: 6px;
  font-weight: 700;
  color: var(--ink-soft);
}

.trait-option {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 6px 4px;
  cursor: pointer;
}

.trait-option input {
  width: 20px;
  height: 20px;
  flex: none;
}

.trait-results {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.trait-result {
  padding: 12px;
  border-radius: var(--r-md);
  background: var(--g-sky);
}

.trait-result-head {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.trait-result-score {
  font-weight: 700;
  color: var(--action);
}

.trait-result-matched {
  margin: 6px 0 10px;
  font-size: 0.9rem;
  color: var(--muted);
}

.trait-message,
.trait-warning {
  margin: 10px 0 0;
  font-size: 0.9rem;
  color: var(--ink-soft);
}

.trait-warning {
  font-weight: 600;
}
```

- [ ] **Step 7: Chạy test**

Run: `node --test tests/ && python -m pytest tests/ -q`
Expected: PASS toàn bộ. Test e2e mới kiểm tra các điều sau:
- Khi `reviewed: false`, công cụ bị ẩn.
- Khi `reviewed: true` (giả lập qua `page.route`), tích "bột màu" và "vị trái cây" thì Nước vui đứng đầu với "Khớp 2/5 đặc điểm".
- Câu cảnh báo luôn hiện.
- Nút "Xem thẻ cảnh báo" cuộn tới đúng thẻ.
- Nút "Bỏ chọn tất cả" xóa hết các ô đã tích và xóa kết quả.

- [ ] **Step 8: Commit**

```bash
git add site/js/trait-checker.js site/index.html site/js/app.js site/css/styles.css tests/test_e2e.py
git commit -m "feat: add trait self-check tool to the assistant section"
```

---

## Sau khi xong

- Công cụ vẫn **ẩn trên site** vì `traits.json` có `"reviewed": false`. Khi nhà trường đã duyệt hai bảng trong spec, đổi thành `true` trong một commit riêng: `content: publish reviewed trait checker data`.
- Push lên `main` sẽ kích hoạt Workers Builds deploy. Chỉ push khi người dùng yêu cầu.
