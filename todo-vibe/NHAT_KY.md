# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng agent, ghi nhật ký).

- Họ tên: Nguyễn Đăng Quang
- Lớp: CNTT1
- Bản Claude Code (`claude --version`): Chưa cài Claude Code trên máy (thực hiện cùng AI agent ở chế độ kiểm duyệt từng bước)
- Chế độ đã dùng: Hỏi trước (Manual)
- Ngày làm: 07/12/2026

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng: tạo đúng `todo.js` ở thư mục gốc, không dùng gói npm ngoài, `add`/`list`/`done` và chạy từ thư mục khác đều đạt | `node ../starter/kiem_thu/chay.js 0`: `# tests 8`, `# pass 8`, `# fail 0`; `node todo.js done 9`: in `Không tìm thấy việc #9.`, mã thoát 1 | Giữ: đúng toàn bộ `HOP_DONG.md` và 8/8 test lần 0 |
| 1 | Không thấy chỗ hỏng: `rename` đổi tên cả việc chưa xong và việc đã xong, giữ nguyên trạng thái `[x]` và từ chối tên rỗng/khoảng trắng/số sai | `node ../starter/kiem_thu/chay.js 1`: `# tests 12`, `# pass 12`, `# fail 0`; `node todo.js rename 1 "Đặt phòng họp tầng 3"` giữ `[x]` | Giữ: đúng phạm vi yêu cầu, không làm hỏng phần lần 0 |
| 2 | Không thấy chỗ hỏng: `--due` kiểm định dạng `YYYY-MM-DD`, ngày tồn tại thật, giữ nguyên chuỗi ngày nên không lệch múi giờ; `list` in `(hạn YYYY-MM-DD)` đúng mẫu | `node ../starter/kiem_thu/chay.js 2`: `# tests 19`, `# pass 19`, `# fail 0`; `node todo.js add "Ngày sai" --due 2026-02-30` bị từ chối với mã thoát 1 | Giữ: đạt 19/19 test lần 0 đến 2, kể cả 3 múi giờ |
| 3 | Không thấy chỗ hỏng: `delete` xóa đúng theo `id`, giữ nguyên số các việc còn lại, không dùng lại `id` đã xóa (`nextId` tăng đều) và từ chối số sai/thiếu/xóa lại | `node ../starter/kiem_thu/chay.js 3`: `# tests 25`, `# pass 25`, `# fail 0`; `node todo.js delete 2` lần 2 và `node todo.js delete abc` đều trả mã thoát 1 | Giữ: đạt 25/25 test toàn bộ 4 lần giao việc |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 tệp (`?? todo.js`) | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | 1 tệp (` M todo.js`) | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | 1 tệp (` M todo.js`) | 19 / 19 | 19 / 19 | 1 | 0 |
| 3 | 1 tệp (` M todo.js`) | 25 / 25 | 25 / 25 | 1 | 0 |
