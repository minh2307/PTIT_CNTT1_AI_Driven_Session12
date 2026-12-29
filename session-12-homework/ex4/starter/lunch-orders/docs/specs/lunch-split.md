# Spec: chia tiền cơm trưa theo ngày

Ngày: 16/12/2026 · Người viết: agent · Người duyệt: Nam, chị Linh · Trạng thái: đã duyệt
Yêu cầu gốc của chị Linh: "Mỗi lần ai ứng tiền trả shipper xong lại phải ngồi chia tay, hay lệch vài nghìn. Thêm lệnh in mỗi người phải chuyển lại bao nhiêu."

## User story
Là người ứng tiền trả shipper cho cả nhóm, mình muốn in số tiền từng người phải chuyển lại cho một ngày đặt cơm, để mọi người chuyển khoản đúng số và mình không bị hụt tiền.

## Quy tắc tính tiền
- R1. Phần của một người = tổng giá các món người đó đặt trong ngày + phí ship của ngày chia đều cho số người đặt trong ngày.
- R2. Đếm theo người, không theo món: một người đặt hai món chỉ chịu một phần ship. Tên so bằng `sameName` (sổ có tên ghi tay `bình `).
- R3. Phần của mỗi người làm tròn lên đến bội 1.000 đ, để tổng thu không thấp hơn số đã trả quán.
- R4. Thứ tự người theo lần đặt đầu tiên trong sổ; tên in lấy ở lần đặt đầu tiên, bỏ khoảng trắng hai đầu.
- R5. Người ứng tiền vẫn có dòng của mình, ghi thêm ` (người ứng)`. Dòng cuối cộng phần của những người còn lại (người ứng không tự chuyển cho mình). Người ứng không đặt món hôm đó thì cần thu đủ từ mọi người.

## Tiêu chí chấp nhận
Chạy ở thư mục `lunch-orders`, dữ liệu là `data/lunch-orders.json` và `data/days.json` hiện có. Mỗi tiêu chí: lệnh → các dòng in ra đúng từng chữ → mã thoát.
1. Có người đặt hai món, một món sổ ghi tên `bình `; ship 25.000 đ chia 4 người: `node src/app.js split 2026-12-10` → `Cơm trưa 10/12/2026 (ship 25.000 đ, Nam ứng tiền)`, `- Linh: 42.000 đ`, `- Nam: 47.000 đ (người ứng)`, `- Bình: 52.000 đ`, `- Hà: 37.000 đ`, `Cần thu: 131.000 đ từ 3 người` → mã thoát 0.
2. Người ứng không đặt món: `node src/app.js split 2026-12-08` → `Cơm trưa 08/12/2026 (ship 15.000 đ, Linh ứng tiền)`, `- Nam: 58.000 đ`, `- Hà: 38.000 đ`, `Cần thu: 96.000 đ từ 2 người` → mã thoát 0.
3. Ngày miễn ship: `node src/app.js split 2026-12-09` → `Cơm trưa 09/12/2026 (ship 0 đ, Bình ứng tiền)`, `- Linh: 35.000 đ`, `- Bình: 40.000 đ (người ứng)`, `Cần thu: 35.000 đ từ 1 người` → mã thoát 0.
4. Ngày không ai đặt: `node src/app.js split 2026-12-11` → `Cơm trưa 11/12/2026: chưa có ai đặt.` → mã thoát 0.
5. Ngày sai: `node src/app.js split 2026-12-32` → `Ngày không hợp lệ: 2026-12-32 (cần dạng YYYY-MM-DD, ví dụ 2026-12-10)` → mã thoát 1.
6. Thiếu ngày: `node src/app.js split` → `Cách dùng: node src/app.js split <YYYY-MM-DD>` → mã thoát 1.
7. Không ảnh hưởng phần cũ: `node src/app.js orders 2026-12-10` in như trước; `npm test` qua hết; sau khi chạy các lệnh trên, `git status --short data` không in gì → mã thoát 0.

## Ngoài phạm vi
- Chuyển khoản tự động, tạo mã QR.
- Ghi ai đã chuyển tiền, nhắc người chưa chuyển.
- Mã giảm giá của quán.
- Ghi hay sửa `data/` (lệnh chỉ đọc).
- Giao diện web.

## Ràng buộc (từ AGENTS.md)
CommonJS; tính toán trong tệp riêng ở `src/`, `src/app.js` chỉ nối lệnh; dùng `money`, `sameName`, `parseDate` có sẵn; lỗi in bằng `console.error`, mã thoát 1; không sửa `data/`; không cài thêm gói npm. Test cốt lõi do người viết tay, commit trước khi giao agent.
