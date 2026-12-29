# Chia tiền cơm Implementation Plan

> **Cho agent:** làm từng task theo thứ tự, chỉ task được giao. Các bước dùng ô đánh dấu `- [ ]` để theo dõi.

**Goal:** Thêm lệnh `node src/app.js split <YYYY-MM-DD>` in số tiền từng người phải chuyển lại cho người ứng tiền của một ngày đặt cơm.

**Architecture:** `src/split.js` tính phần tiền của từng người (Task 1); `src/bill.js` tạo các dòng in (Task 2); `src/app.js` chỉ đọc đối số, gọi hai hàm, in và đặt mã thoát (Task 3). Dữ liệu chỉ đọc.

**Tech Stack:** Node 22, CommonJS, `node:test` (không thêm gói npm).

**Spec:** `docs/specs/lunch-split.md`

## Global Constraints

- Mỗi task một lô, đi đúng vòng đỏ – xanh: người viết tay test cốt lõi, chạy thấy đỏ đúng lý do, người commit test đỏ; agent viết vừa đủ cho xanh, không sửa, không xóa, không bỏ qua test đã commit (được thêm test mới).
- Xong mỗi task agent dừng (điểm dừng): người tự chạy `npm test`, đọc `git diff`, rồi người commit `Task N: ...`. Agent không tự commit.
- Dùng `money`, `sameName`, `parseDate`, `ordersOfDay`, `dayInfo` có sẵn. Không sửa `data/`; không cài thêm gói npm.

---

### Task 1: Phần tiền của từng người

**Files:**
- Create: `src/split.js`
- Test: `test/split.test.js` (Nam viết)

**Interfaces:**
- Consumes: `sameName` (`src/names.js`).
- Produces: `splitBill(orders, shipFee) -> { name, amount }[]`. `orders`: các món của một ngày (`{ name, dish, price }`, thứ tự như trong sổ); `shipFee`: số đồng. Kết quả theo R1 đến R4 của spec; không có món thì `[]`.

- [ ] **Step 1: Nam viết tay 5 test (AI-0)**, dữ liệu nhỏ tự đặt, kết quả mong đợi tính tay theo quy tắc: `chia: mỗi người trả món của mình cộng phần ship chia đều` (R1), `chia: người đặt hai món chỉ chịu một phần ship` (R2), `chia: làm tròn lên đến bội 1.000 đ` (R3), `chia: tên ghi tay "bình " vẫn là Bình` (R2, R4), `chia: ngày không có món nào thì trả mảng rỗng`.

- [ ] **Step 2: Chạy test, phải đỏ đúng lý do**

Run: `node --test test/split.test.js`
Expected: trượt vì chưa có tệp code: `Cannot find module '../src/split'` (không phải lỗi cú pháp trong test)

- [ ] **Step 3: Nam commit test đỏ** `Task 1 (đỏ): ...` (chỉ `test/split.test.js`)

- [ ] **Step 4: Giao agent viết `splitBill` vừa đủ cho 5 test xanh**

- [ ] **Step 5: Chạy cả bộ**

Run: `npm test`
Expected: `# fail 0`; 6 test cũ và 5 test của Task 1 đều qua (`# tests 11`, `# pass 11` nếu agent không thêm test)

- [ ] **Step 6: Điểm dừng: người đọc diff rồi commit**

Run: `git diff -- test/split.test.js`
Expected: không có dòng bớt (`-`) nào; chỉ có dòng thêm nếu agent thêm test mới
Run: `git status --short`
Expected: chỉ `src/split.js` (và `test/split.test.js` nếu agent thêm test)

Người commit `Task 1: ...`.

### Task 2: Các dòng in của lệnh split

**Files:**
- Create: `src/bill.js`
- Test: `test/bill.test.js` (Hà viết)

**Interfaces:**
- Consumes: `money` (`src/money.js`), `sameName` (`src/names.js`); dạng kết quả `{ name, amount }[]` của `splitBill` (Task 1).
- Produces: `billLines(label, shares, shipFee, payer) -> string[]`. `label`: ngày dạng `10/12/2026` (`parseDate(...).label`); `shares`: kết quả `splitBill` của ngày đó; `shipFee`, `payer`: lấy từ `dayInfo`. Trả đúng các dòng in của tiêu chí 1 đến 4 trong spec, theo R5.

- [ ] **Step 1: Hà viết tay test (AI-0)**: mỗi tiêu chí 1, 2, 3, 4 của spec có ít nhất một test gọi `billLines`. Đầu vào viết tay: `label`, phần tiền từng người chép từ các dòng in của tiêu chí, phí ship và người ứng của ngày đó trong `data/days.json`. Kết quả mong đợi: các dòng in của tiêu chí, đúng từng chữ, so bằng `assert.deepStrictEqual`.

- [ ] **Step 2: Chạy test, phải đỏ đúng lý do**

Run: `node --test test/bill.test.js`
Expected: trượt vì chưa có tệp code: `Cannot find module '../src/bill'` (không phải lỗi cú pháp trong test)

- [ ] **Step 3: Hà commit test đỏ** `Task 2 (đỏ): ...` (chỉ `test/bill.test.js`)

- [ ] **Step 4: Giao agent viết `billLines` vừa đủ cho test xanh**

- [ ] **Step 5: Chạy cả bộ**

Run: `npm test`
Expected: `# fail 0`

- [ ] **Step 6: Điểm dừng: người đọc diff rồi commit** (như Step 6 của Task 1, với `test/bill.test.js` và `src/bill.js`)

### Task 3: Nối lệnh split

**Files:**
- Modify: `src/app.js`
- Modify: `AGENTS.md` (mục Lệnh, Cấu trúc thư mục)
- Test: `test/app.test.js` (người viết: chạy lệnh thật bằng `spawnSync`, không dùng hàm giả)

**Interfaces:**
- Consumes: `splitBill` (Task 1), `billLines` (Task 2), `parseDate`, `loadOrders`, `ordersOfDay`, `loadDays`, `dayInfo`.
- Produces: nhánh `split` trong `src/app.js`.

- [ ] **Step 1: Người viết tay test** cho tiêu chí 1, 4, 5, 6 (chạy lệnh thật, so dòng in và mã thoát)
- [ ] **Step 2: Chạy test, phải đỏ đúng lý do** (lệnh `split` chưa có: `Lệnh không có: split. Các lệnh: orders`)
- [ ] **Step 3: Người commit test đỏ**
- [ ] **Step 4: Giao agent nối lệnh**; câu lỗi ngày sai, thiếu ngày giống lệnh `orders`
- [ ] **Step 5: Kiểm từng tiêu chí của spec**

Run: `node src/app.js split 2026-12-10`
Expected (mã thoát 0):
```text
Cơm trưa 10/12/2026 (ship 25.000 đ, Nam ứng tiền)
- Linh: 42.000 đ
- Nam: 47.000 đ (người ứng)
- Bình: 52.000 đ
- Hà: 37.000 đ
Cần thu: 131.000 đ từ 3 người
```
Run: `node src/app.js split 2026-12-08`
Expected (mã thoát 0):
```text
Cơm trưa 08/12/2026 (ship 15.000 đ, Linh ứng tiền)
- Nam: 58.000 đ
- Hà: 38.000 đ
Cần thu: 96.000 đ từ 2 người
```
Run: `node src/app.js split 2026-12-09`
Expected (mã thoát 0):
```text
Cơm trưa 09/12/2026 (ship 0 đ, Bình ứng tiền)
- Linh: 35.000 đ
- Bình: 40.000 đ (người ứng)
Cần thu: 35.000 đ từ 1 người
```
Run: `node src/app.js split 2026-12-11`
Expected (mã thoát 0): `Cơm trưa 11/12/2026: chưa có ai đặt.`
Run: `node src/app.js split 2026-12-32`
Expected (mã thoát 1): `Ngày không hợp lệ: 2026-12-32 (cần dạng YYYY-MM-DD, ví dụ 2026-12-10)`
Run: `node src/app.js split`
Expected (mã thoát 1): `Cách dùng: node src/app.js split <YYYY-MM-DD>`
Run: `node src/app.js orders 2026-12-10`
Expected (mã thoát 0): 6 dòng như trước, dòng đầu `Đơn cơm 10/12/2026: 5 món, ship 25.000 đ (Nam ứng)`
Run: `git status --short data`
Expected: không in gì

- [ ] **Step 6: Điểm dừng: người đọc diff rồi commit** `Task 3: ...`
