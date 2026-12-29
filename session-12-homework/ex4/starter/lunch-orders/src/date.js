// Ngày gõ ở dòng lệnh, dạng YYYY-MM-DD ("2026-12-10").

// Đọc ngày. Đúng dạng và có thật thì trả { key: "2026-12-10", label: "10/12/2026" }; sai thì trả null.
function parseDate(text) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(text).trim());
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (month < 1 || month > 12) return null;
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  if (day < 1 || day > daysInMonth) return null;
  return { key: `${m[1]}-${m[2]}-${m[3]}`, label: `${m[3]}/${m[2]}/${m[1]}` };
}

module.exports = { parseDate };
