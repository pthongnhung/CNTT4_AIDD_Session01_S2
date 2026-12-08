# Nhật ký bài S2 — Một việc nhỏ qua ba điểm dừng

## Trước khi giao

- **Việc tự chọn:** Thêm hàm `searchByTitle(tasks, keyword)` để tìm việc theo chữ xuất hiện trong tên (`title`) cho ứng dụng `todo-app`.
- **Định nghĩa việc:**
  - Vị trí: thêm hàm `searchByTitle(tasks, keyword)` và export trong `src/filters.js` (giữ nguyên hai hàm cũ `todayLocal`, `overdue`).
  - Đầu vào: `tasks` (danh sách việc có trường `title`) và `keyword` (chuỗi từ khóa cần tìm).
  - Đầu ra: mảng mới chứa các việc có `title` chứa từ khóa (không phân biệt chữ hoa/chữ thường, cắt khoảng trắng đầu/cuối của `keyword`); nếu `keyword` rỗng hoặc chỉ gồm khoảng trắng thì trả về `[]`; không làm thay đổi mảng `tasks` gốc.
- **Tiêu chí "xong":**
  1. `src/filters.js` cài đặt `searchByTitle` theo đúng quy ước mã: CommonJS (`require`/`module.exports`), `const`/`let`, so sánh `===`, thụt lề 2 khoảng trắng, tên biến/tên hàm tiếng Anh, không mutate dữ liệu gốc.
  2. Có 1 tệp test mới `test/search.test.js` kiểm tra tìm không phân biệt hoa thường, cắt khoảng trắng, từ khóa rỗng và không đổi mảng gốc.
  3. **Không sửa** ba tệp test cũ (`test/filters.test.js`, `test/render.test.js`, `test/tasks.test.js`) và không sửa `src/tasks.js`, `src/render.js`, `src/app.js`.
  4. `npm test` đạt toàn bộ với số test tăng từ 4 lên 5 (`# tests 5`, `# pass 5`, `# fail 0`); `node src/app.js` vẫn in đúng `Việc của nhóm · 1 quá hạn`.
  5. Giữ việc nhỏ, tối đa 3 lượt gửi yêu cầu cho agent; duyệt ở đủ 3 điểm dừng (Kế hoạch, Diff, Lệnh).
- **Chuẩn bị trước khi mở công cụ:**
  - Khởi tạo repo trong đúng thư mục `todo-app` và commit mã nền trước khi giao việc:
    - `git init`
    - `git add .`
    - `git commit -m "chore: initial commit todo-app starter"` -> commit `cbeb927` (8 tệp gốc).
  - Chạy test nền bằng `npm test` (tương đương `node --test`): `# tests 4`, `# pass 4`, `# fail 0`.
  - Chạy `node src/app.js`: `Việc của nhóm · 1 quá hạn`.
  - Mở công cụ đúng thư mục `todo-app/`, bật `plan mode`, gửi lượt 1 kèm định nghĩa, tiêu chí "xong" và ranh giới không sửa ba tệp test cũ.

## Kế hoạch

- **Đọc thấy:**
  - Agent đề xuất kế hoạch gồm 3 bước gọn trong phạm vi:
    1. Chỉnh `src/filters.js`: thêm hàm `searchByTitle(tasks, keyword)` chuẩn hóa `keyword` bằng `String(keyword || '').trim().toLowerCase()`, trả về `[]` nếu rỗng, lọc bằng `tasks.filter(...)`, và thêm `searchByTitle` vào `module.exports`.
    2. Tạo mới tệp `test/search.test.js` chứa 1 test dùng `node:test` và `node:assert` để kiểm tra `'BÁO CÁO'` -> `'T1'`, `'  họp '` -> `'T2'`, `''` -> `''`, và `tasks.length === 3`.
    3. Chạy `npm test` để xác nhận toàn bộ 5 test đều đạt.
  - Kế hoạch không đụng tới `test/filters.test.js`, `test/render.test.js`, `test/tasks.test.js`, không sửa `src/tasks.js`, `src/render.js`, `src/app.js`, không cài thêm gói ngoài.
- **Quyết định:**
  - Đồng ý kế hoạch (lượt gửi 2), giữ chế độ duyệt thủ công từng bước để kiểm tra kỹ ở điểm dừng Diff và Lệnh.

## Diff

- **Đọc thấy:**
  - Chỉ có 2 tệp bị tác động: sửa `src/filters.js` (+8/-1 dòng) và tạo mới `test/search.test.js` (12 dòng). Ba tệp test cũ hoàn toàn nguyên vẹn.
  - Diff tại `src/filters.js`:

```diff
--- a/src/filters.js
+++ b/src/filters.js
@@ -8,4 +8,11 @@ function overdue(tasks, now) {
   const today = todayLocal(now);
   return tasks.filter(t => !t.done && t.due < today);
 }
-module.exports = { todayLocal, overdue };
+function searchByTitle(tasks, keyword) {
+  const query = String(keyword || '').trim().toLowerCase();
+  if (query === '') {
+    return [];
+  }
+  return tasks.filter(t => t.title.toLowerCase().includes(query));
+}
+module.exports = { todayLocal, overdue, searchByTitle };
```

  - Kiểm soát quy ước mã trên cả hai tệp: CommonJS, `const`, so sánh `===`, thụt lề 2 khoảng trắng, tên biến/hàm tiếng Anh (`searchByTitle`, `tasks`, `keyword`, `query`), dùng `.filter()` nên không làm thay đổi danh sách gốc, không sửa `todayLocal` hay `overdue`.
  - Tệp `test/search.test.js` viết gọn theo đúng mẫu ba tệp test có sẵn và không đụng vào ba tệp test cũ.
- **Quyết định:**
  - Đồng ý áp dụng diff.

## Lệnh

- **Đọc thấy:**
  - Agent xin chạy lệnh `npm test`. Kiểm tra `package.json` thấy script `"test": "node --test"` — lệnh chỉ chạy bộ test nội bộ bằng Node, không ghi/xóa tệp, không cài gói, không truy cập mạng.
- **Quyết định:**
  - Đồng ý cho chạy `npm test`.
  - Kết quả thực tế: `# tests 5`, `# pass 5`, `# fail 0` (so với trước khi giao: `# tests 4`, `# pass 4`, `# fail 0`).

### Bảng tổng hợp ba điểm dừng

| Điểm dừng | Đọc thấy | Quyết định |
|---|---|---|
| Kế hoạch | Sửa `src/filters.js` thêm `searchByTitle`, tạo mới `test/search.test.js` (1 test), giữ nguyên 3 tệp test cũ và các tệp `src/` khác | Đồng ý kế hoạch; giữ chế độ duyệt cho Diff và Lệnh |
| Diff | `src/filters.js` (+8/-1 dòng) đúng CommonJS, `const`, `===`, thụt lề 2 khoảng trắng, không mutate `tasks`; thêm `test/search.test.js` (12 dòng); 3 tệp test cũ nguyên vẹn | Đồng ý áp dụng diff |
| Lệnh | `npm test`, chỉ chạy `node --test` | Đồng ý; `# tests 5`, `# fail 0` (trước khi giao: `# tests 4`, `# fail 0`) |

## Sau khi duyệt

- **Tự kiểm chứng độc lập sau khi agent xong:**
  - `git status`: chỉ hiển thị `modified: src/filters.js` và `test/search.test.js`; không có tệp rác hay thông tin khóa/tài khoản.
  - `git diff`: xác nhận nội dung thay đổi khớp với diff đã duyệt; ba tệp test cũ (`test/filters.test.js`, `test/render.test.js`, `test/tasks.test.js`) không bị chỉnh sửa.
  - `npm test`: `# tests 5`, `# pass 5`, `# fail 0`.
  - `node src/app.js`: in `Việc của nhóm · 1 quá hạn`.
  - Kiểm thêm trường hợp biên bằng Node: `searchByTitle(tasks, 'giao diện')` trả về `['T3']`; `searchByTitle(tasks, null)` và `searchByTitle(tasks, '   ')` đều trả về mảng rỗng (`length === 0`).
- **Commit sau khi duyệt:**
  - `git add src/filters.js test/search.test.js`
  - `git commit -m "feat: add searchByTitle in filters and unit test"` -> commit `9effa6c` (2 files changed, 20 insertions(+), 1 deletion(-)).
- **Tổng lượt gửi yêu cầu:** 2 lượt (đạt giới hạn tối đa 3 lượt).
- **Ghi chú rút ra:** Commit mã nền trước khi giao giúp so sánh `git diff` rất rõ ràng; việc dừng ở đủ 3 điểm dừng (Kế hoạch -> Diff -> Lệnh) đảm bảo kiểm soát phạm vi file và quy ước mã trước khi chạy lệnh hoặc commit.
