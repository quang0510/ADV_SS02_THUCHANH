# Nhật ký chỗ hỏng: app Todo làm ở chế độ lập kế hoạch (Plan mode)

Mức AI: AI-2 (làm cùng agent ở chế độ lập kế hoạch, ghi nhật ký).

- Họ tên: Nguyễn Đăng Quang
- Lớp: (điền lớp)
- Bản Claude Code (`claude --version`): Chưa cài Claude Code trên máy (thực hiện cùng AI agent ở chế độ lập kế hoạch và duyệt từng bước)
- Chế độ đã dùng: Lập kế hoạch (Plan mode) -> Hỏi trước (Manual)
- Ngày làm: 07/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước khi sửa mã: dùng `path.join(__dirname, 'todos.json')` để chạy được từ mọi thư mục, tách hàm `cleanTitle`/`parseId` để chặn tên chỉ có khoảng trắng và số không hợp lệ, lưu `nextId` tăng đều | `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0` | Giữ: đúng toàn bộ `HOP_DONG.md` và 8/8 test lần 0 |
| 1 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước khi sửa mã: tái sử dụng `parseId` và `cleanTitle`, chỉ đổi thuộc tính `title` nên giữ nguyên trạng thái `[x]` và không ảnh hưởng việc khác | `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0` | Giữ: đạt 12/12 test lần 0 đến 1 |
| 2 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước khi sửa mã: kiểm tra định dạng `YYYY-MM-DD` kết hợp `Date.UTC` để chặn ngày không có thật (`2026-02-30`, `2026-13-01`) và lưu chuỗi thuần nên không bị lệch ngày giữa các múi giờ | `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0` | Giữ: đạt 19/19 test lần 0 đến 2 |
| 3 | Không thấy chỗ hỏng. Kế hoạch đã bắt trước khi sửa mã: kiểm tra `index === -1` trước khi `splice` để không xóa nhầm phần tử cuối, không giảm `nextId` sau khi xóa nên không bao giờ dùng lại số cũ | `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0` | Giữ: đạt 25/25 test toàn bộ 4 lần giao việc |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 tệp (`?? todo.js`) | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | 1 tệp (` M todo.js`) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | 1 tệp (` M todo.js`) | 19 / 19 | 19 / 19 | 1 | 0 |
| 3 | 1 tệp (` M todo.js`) | 25 / 25 | 25 / 25 | 1 | 0 |
