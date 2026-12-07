# So sánh Vibe coding (`todo-vibe`) và Plan mode (`todo-plan`)

| Tiêu chí (đo được) | Lấy từ | Vibe coding (`todo-vibe`) | Plan mode (`todo-plan`) |
|---|---|---|---|
| Số chỗ hỏng | Số dòng Sửa và Quay lui trong nhật ký | 0 | 0 |
| Số lần quay lui | Bảng số liệu | 0 | 0 |
| Số tệp bị đổi, cộng bốn lần | `kiem_tra.mjs so-sanh` | 8 (2 + 2 + 2 + 2) | 8 (2 + 2 + 2 + 2) |
| Số test qua ngay sau khi agent xong, từng lần | Bảng số liệu | Lần 0: 8/8; Lần 1: 12/12; Lần 2: 19/19; Lần 3: 25/25 | Lần 0: 8/8; Lần 1: 12/12; Lần 2: 19/19; Lần 3: 25/25 |
| Số lượt gửi cho agent | Bảng số liệu | 4 (1 lượt mỗi lần) | 4 (1 lượt mỗi lần) |

## Kết luận

1. Trong lần chạy này, cả `todo-vibe` và `todo-plan` đều ghi nhận 0 chỗ hỏng và 0 lần quay lui, đạt đủ 8/8, 12/12, 19/19 và 25/25 test ngay sau khi hoàn thành từng lần giao việc.
2. Tổng số tệp bị đổi cộng bốn lần ở cả hai repo đều là 8 tệp (mỗi lần giao việc chỉ chạm đúng 2 tệp: `todo.js` và `NHAT_KY.md`) và tổng số lượt gửi đều là 4 lượt.
3. Dù các con số đo được bằng nhau (0 chỗ hỏng và 25/25 test qua ở cả hai chế độ), chế độ lập kế hoạch (`todo-plan`) giúp rà soát trước các biên dễ sai như `path.join(__dirname, 'todos.json')`, `Date.UTC` tránh lệch múi giờ và `index === -1` trước khi `splice` ngay từ bước duyệt kế hoạch thay vì chỉ kiểm tra sau khi mã đã viết xong.
4. Kết quả sinh mã của agent không cố định giữa hai lần chạy khác nhau, nên một lần so sánh duy nhất với 4 câu yêu cầu chưa đủ để kết luận chung rằng hai chế độ luôn cho kết quả như nhau trên mọi bài toán.
