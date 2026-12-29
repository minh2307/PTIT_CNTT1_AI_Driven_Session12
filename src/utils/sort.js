// So sánh và xếp danh sách việc.

// Hạn sớm trước; việc chưa có hạn xếp sau; cùng hạn thì số việc nhỏ trước.
function compareByDue(a, b) {
  if (a.due_date == null && b.due_date == null) return a.id - b.id;
  if (a.due_date == null) return 1;
  if (b.due_date == null) return -1;
  return a.due_date.localeCompare(b.due_date) || a.id - b.id;
}

// "due_date" -> { key: "due_date", desc: false }; "-due_date" -> desc true; "title"; giá trị khác -> null.
function parseSort(value) {
  if (value === 'due_date') return { key: 'due_date', desc: false };
  if (value === '-due_date') return { key: 'due_date', desc: true };
  if (value === 'title') return { key: 'title', desc: false };
  return null;
}

// Tên theo thứ tự chữ cái tiếng Việt; cùng tên thì số việc nhỏ trước.
function compareByTitle(a, b) {
  return a.title.localeCompare(b.title, 'vi') || a.id - b.id;
}

module.exports = { compareByDue, parseSort, compareByTitle };
