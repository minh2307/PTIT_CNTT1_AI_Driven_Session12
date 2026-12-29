// Dòng lệnh của sổ đặt cơm: node src/app.js <lệnh> <ngày>
const { parseDate } = require('./date');
const { loadOrders, loadDays, ordersOfDay, dayInfo } = require('./orders');
const { orderLines } = require('./report');

function main(args) {
  const [command, dateText] = args;
  if (command === 'orders') {
    if (dateText === undefined) {
      console.error('Cách dùng: node src/app.js orders <YYYY-MM-DD>');
      return 1;
    }
    const day = parseDate(dateText);
    if (!day) {
      console.error(`Ngày không hợp lệ: ${dateText} (cần dạng YYYY-MM-DD, ví dụ 2026-12-10)`);
      return 1;
    }
    const lines = orderLines(day.label, ordersOfDay(loadOrders(), day.key), dayInfo(loadDays(), day.key));
    for (const line of lines) console.log(line);
    return 0;
  }
  console.error(`Lệnh không có: ${command === undefined ? '(trống)' : command}. Các lệnh: orders`);
  return 1;
}

process.exitCode = main(process.argv.slice(2));
