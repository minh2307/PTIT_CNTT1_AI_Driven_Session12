# Cơm trưa chung của nhóm chị Linh

## Lệnh
- Chạy cả bộ test: `npm test` (phải qua hết trước khi báo xong một task)
- Chạy một file test: `node --test test/date.test.js`
- Xem đơn cơm một ngày: `node src/app.js orders 2026-12-10`

## Cấu trúc thư mục
- `src/app.js`: đọc đối số dòng lệnh, gọi hàm, in kết quả, đặt mã thoát; không tính toán ở đây
- `src/date.js`: `parseDate` (đọc `YYYY-MM-DD`, trả `{ key, label }` với `label` dạng `10/12/2026`; sai dạng trả `null`)
- `src/orders.js`: `loadOrders`, `loadDays`, `ordersOfDay`, `dayInfo`
- `src/money.js`: `money` (in `35.000 đ`)
- `src/names.js`: `sameName` (so tên bỏ khoảng trắng hai đầu, không phân biệt hoa thường)
- `src/report.js`: `orderLines` cho lệnh `orders`
- `data/lunch-orders.json`: đơn cơm thật (mỗi dòng một món); `data/days.json`: phí ship và người ứng tiền từng ngày
- `docs/specs/`, `docs/plans/`: spec và plan

## Quy ước code
- CommonJS (`require`, `module.exports`); test bằng `node:test` và `node:assert`, tệp `src/x.js` có test ở `test/x.test.js`
- Tiền, tên, ngày: gọi `money`, `sameName`, `parseDate` có sẵn, không viết hàm mới
- Lỗi in bằng `console.error`, mã thoát 1

## Không được làm
- Không sửa `data/` (đơn cơm thật của nhóm), kể cả khi chạy thử
- Không cài thêm gói npm
- Test cốt lõi của mỗi task do người viết tay và commit trước khi giao agent. Agent không sửa, không xóa, không bỏ qua test đã commit (test trượt thì sửa code); chỉ được thêm test mới
- Agent không tự commit: xong mỗi task thì dừng để người đọc diff, người commit
