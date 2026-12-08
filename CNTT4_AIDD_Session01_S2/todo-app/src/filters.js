function todayLocal(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
function overdue(tasks, now) {
  const today = todayLocal(now);
  return tasks.filter(t => !t.done && t.due < today);
}
function searchByTitle(tasks, keyword) {
  const query = String(keyword || '').trim().toLowerCase();
  if (query === '') {
    return [];
  }
  return tasks.filter(t => t.title.toLowerCase().includes(query));
}
module.exports = { todayLocal, overdue, searchByTitle };
