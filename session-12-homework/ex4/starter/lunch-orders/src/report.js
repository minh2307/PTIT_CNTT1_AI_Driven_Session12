// Lệnh orders: các món đã đặt của một ngày.
const { money } = require('./money');

function orderLines(label, orders, info) {
  if (orders.length === 0) return [`Đơn cơm ${label}: chưa có ai đặt.`];
  return [
    `Đơn cơm ${label}: ${orders.length} món, ship ${money(info.ship)} (${info.payer} ứng)`,
    ...orders.map((o) => `- ${o.name.trim()}: ${o.dish} ${money(o.price)}`),
  ];
}

module.exports = { orderLines };
