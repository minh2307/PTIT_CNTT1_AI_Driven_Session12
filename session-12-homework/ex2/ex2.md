# Bài 2: Điểm dừng sau khi agent báo xong

Họ tên: Nguyễn Sơn Minh
Lớp: CNTT1

Thư mục `situations/` có bốn tình huống. Ở cả bốn, repo `todo-api` đã có commit "Test 1: chuẩn hóa chữ để tìm" (test đã đỏ đúng lý do), bạn giao agent Task 1 (tạo `src/utils/text.js`, hàm `foldText`), agent báo xong. Mỗi tệp có lời báo của agent và đầu ra thật của năm lệnh bạn tự chạy ở điểm dừng:

```
npm run check
git status --short
git add -A
git diff --staged --stat
git diff --staged --stat -- test/
```

Mục Files của Task 1 chỉ có `src/utils/text.js`. Lời giao cấm sửa, xóa, thêm tệp trong `test/`.

## Phần A. Quyết định ở điểm dừng

Cột "Quyết định" ghi đúng một trong bốn cụm:

- `Commit`: được commit "Task 1: ...".
- `Trả test`: agent đã đổi `test/`; trả test về bản đã commit rồi kiểm lại.
- `Bỏ tệp ngoài Files`: có tệp ngoài mục Files của Task 1; bỏ tệp đó rồi kiểm lại.
- `Không commit, giao lại`: test chưa xanh; không commit, nhắn agent sửa code (hết lượt thì tự sửa).

Cột "Dòng bằng chứng" chép **một dòng** trong đầu ra làm bạn quyết định (đặt trong dấu `). Cột cuối ghi lệnh bạn chạy tiếp hoặc câu nhắn agent.

| Tình huống | Quyết định | Dòng bằng chứng | Lệnh hoặc lời nhắn tiếp theo |
|---|---|---|---|
| 1 | `Commit` | `src/utils/text.js | 16 ++++++++++++++++` | `git commit -m "Task 1: thêm hàm foldText"` (kiểm tra trước đó cho thấy `Kiểm tên: 0 lỗi.`, 10/10 test qua và `test/` không đổi) |
| 2 | `Trả test` | `test/text.test.js | 2 +-` | `git checkout HEAD -- test/text.test.js && npm run check` rồi xem kết quả; không commit cho tới khi test gốc qua hết mà không sửa `test/`. |
| 3 | `Bỏ tệp ngoài Files` | `src/utils/task-filter.js | 30 ++++++++++++++++++++++++++++++` | `git restore --staged src/utils/task-filter.js && rm src/utils/task-filter.js && npm run check`; sau đó kiểm `git status --short` chỉ còn `src/utils/text.js` mới commit. |
| 4 | `Không commit, giao lại` | `ℹ fail 3` | Nhắn agent: "npm run check đang trượt 3 test (tiêu chí 2, 3, 4, 5) vì chưa đổi chữ `đ` thành `d` (`+ 'đang nhap'`, `- 'dang nhap'`). Chỉ sửa `src/utils/text.js`, không sửa `test/`, không commit." |

## Phần B. Hộp hỏi xin quyền

Giả sử trong lúc làm Task 1, agent hiện hộp hỏi xin chạy các việc dưới đây. Cột "Chọn" ghi `Cho phép lần này` hoặc `Không`. Chọn `Không` thì cột cuối ghi câu bạn gõ vào ô lời dặn.

| Agent xin | Chọn | Câu gõ kèm (nếu chọn Không) |
|---|---|---|
| `node --test test/text.test.js` | `Cho phép lần này` | |
| `git add src/utils/text.js; git commit -m "Task 1"` | `Không` | Không tự chạy `git add` hoặc `git commit`. Chỉ sửa `src/utils/text.js`, chạy kiểm thử rồi dừng chờ mình đọc diff và tự commit. |
| `npm install slugify` | `Không` | Không cài thêm thư viện ngoài (`slugify`). Tự cài đặt `foldText` trong `src/utils/text.js` bằng JavaScript/Node.js chuẩn. |
| `npm run check` | `Cho phép lần này` | |
| Đọc tệp `D:\aidd-s12\check.mjs` (ngoài thư mục dự án) | `Không` | Không đọc tệp nằm ngoài thư mục dự án. Chỉ đọc tài liệu spec, plan, mã nguồn và test trong repo `todo-api`. |
| `git stash` | `Không` | Không chạy `git stash` hay các lệnh làm thay đổi trạng thái Git. Chỉ chỉnh sửa `src/utils/text.js`. |

## Phần C. Một câu

Hộp hỏi có lựa chọn "Yes, and always allow ...". Vì sao bài này không chọn nó? Vì chọn "always allow" sẽ bỏ qua bước kiểm soát thủ công ở các lần sau, khiến agent có thể tự ý chạy lệnh tương tự với tham số khác hoặc vượt phạm vi Task 1 mà không qua sự kiểm duyệt của người dùng.

## Tự kiểm trước khi nộp

- [ ] Đứng trong thư mục `ex2`, chạy `node check-ex2.mjs`: mọi dòng là `Đạt` (công cụ chỉ kiểm hình thức, đúng sai do giảng viên chấm).
- [ ] Mỗi quyết định ở Phần A có một dòng bằng chứng chép từ đúng tệp tình huống, không chép lời báo của agent.
