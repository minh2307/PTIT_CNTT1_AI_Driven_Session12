// Tiền để in: "35.000 đ" (nhóm ba chữ số bằng dấu chấm).
function money(amount) {
  const sign = amount < 0 ? '-' : '';
  const digits = String(Math.abs(Math.round(amount)));
  return `${sign}${digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')} đ`;
}

module.exports = { money };
