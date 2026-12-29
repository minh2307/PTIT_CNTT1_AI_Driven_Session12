// Đọc đơn cơm và thông tin từng ngày trong data/ (chỉ đọc, không ghi).
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');

// Mỗi món: { date: "2026-12-10", name, dish, price }. Một người có thể đặt nhiều món trong ngày.
function loadOrders() {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'lunch-orders.json'), 'utf8'));
}

// Mỗi ngày đặt: { date, ship, payer }: phí ship trả quán và người ứng tiền trả shipper.
function loadDays() {
  return JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'days.json'), 'utf8'));
}

// Các món của một ngày (key do parseDate trả về), giữ thứ tự trong sổ.
function ordersOfDay(orders, key) {
  return orders.filter((o) => o.date === key);
}

// Phí ship và người ứng của một ngày; ngày chưa ghi thì ship 0, chưa có người ứng.
function dayInfo(days, key) {
  return days.find((d) => d.date === key) || { date: key, ship: 0, payer: null };
}

module.exports = { loadOrders, loadDays, ordersOfDay, dayInfo };
