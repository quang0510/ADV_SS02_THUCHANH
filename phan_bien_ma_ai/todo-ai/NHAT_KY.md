# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: Nguyễn Đăng Quang
- Lớp: CNTT1
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh mới `delete <số>` và `clear` vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show HEAD -- todo.js`: chỉ bổ sung chữ trong chuỗi `USAGE`; `node todo.js abc` in hướng dẫn có `delete <số>` và `clear` |
| `todo.js` dòng 11-12 (`commands.delete`, `commands.clear`) | Giữ | Đăng ký hai lệnh mới gọi `tasks.removeTask(args[0])` và `tasks.clearDone()`, đúng cấu trúc bảng lệnh và đúng yêu cầu | `git show HEAD -- todo.js`: chỉ thêm 2 nhánh `delete` và `clear`; `node ../chay_test.js`: các test 3.1-3.6 và 4.1-4.3 đều qua sau khi sửa logic bên trong `src/tasks.js` |
| `src/tasks.js` dòng 71 (`module.exports`) | Giữ | Xuất thêm `removeTask` và `clearDone` cùng các hàm cũ, đúng phạm vi yêu cầu | `git show HEAD -- src/tasks.js`: giữ nguyên 4 hàm cũ và xuất thêm `removeTask, clearDone` |
| `src/store.js` dòng 4-5 (`DATA_FILE = 'todos.json'`) | Loại bỏ | Thay đổi ngoài phạm vi yêu cầu: agent tự ý đổi đường dẫn tuyệt đối `path.join(__dirname, '..', 'todos.json')` thành đường dẫn tương đối `'todos.json'`, vi phạm `HOP_DONG.md` (phải luôn dùng `todos.json` cạnh `todo.js` dù chạy từ thư mục nào). Đã khôi phục bản `HEAD~1` bằng `git restore --source=HEAD~1 src/store.js` | `git diff HEAD~1 HEAD -- src/store.js`: đổi `path.join(__dirname, '..', 'todos.json')` thành `'todos.json'`; `node ../chay_test.js` trước sửa: `not ok 8 - 0.8 chạy từ thư mục khác: vẫn dùng todos.json cạnh todo.js`; sau khi khôi phục: `ok 8 - 0.8` |
| `src/tasks.js` dòng 55-61 (`removeTask`) | Sửa | Dùng `Number(idText)` thay vì `parseId(idText)` và không kiểm tra `index === -1` trước khi gọi `data.tasks.splice(index, 1)`. Khi không tìm thấy việc hoặc số sai/thiếu, `findIndex` trả về `-1` nên `splice(-1, 1)` xóa nhầm việc cuối danh sách và trả mã thoát 0. Đã sửa dùng `parseId(idText)` và ném `UserError` khi `index === -1` | `node ../chay_test.js` trước sửa: `not ok 21 - 3.2` (`delete 9` in `Đã xóa #3: In tài liệu`, mã thoát 0), `not ok 22 - 3.3` (`delete` thiếu số xóa nhầm `#3`), `not ok 23 - 3.4` (`delete 2` lần 2 xóa nhầm `#3`); sau khi sửa: `ok 21`, `ok 22`, `ok 23` |
| `src/tasks.js` dòng 1 (`require('node:fs')`) và dòng 67 (`fs.writeJsonSync(...)` trong `clearDone`) | Sửa | Agent gọi hàm `fs.writeJsonSync` không tồn tại trong mô-đun `node:fs` chuẩn (hàm của gói ngoài `fs-extra`), gây crash `TypeError` khi chạy `clear`, đồng thời thêm `require('node:fs')` thừa trong khi đã có `store.save(data)`. Đã xóa dòng 1 và thay dòng 67 bằng `store.save({ ...data, tasks: remaining })` | `node -e "console.log(typeof require('node:fs').writeJsonSync)"` in `undefined`; `node ../chay_test.js` trước sửa: `not ok 26 - 4.1`, `not ok 27 - 4.2`, `not ok 28 - 4.3` đều báo `TypeError: fs.writeJsonSync is not a function`; sau khi sửa: `ok 26`, `ok 27`, `ok 28` (`# pass 28`, `# fail 0`) |
