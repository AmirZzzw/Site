/* صفحه اصلی: تم روشن/تیره + سال فوتر */
(() => {
  const b = document.body, $ = i => document.getElementById(i);
  const ls = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) { return null; } };
  if (ls('th') === 'light') b.classList.remove('dark');
  const tm = $('tm');
  if (tm) tm.onclick = () => { b.classList.toggle('dark'); ls('th', b.classList.contains('dark') ? 'dark' : 'light'); };
  const y = $('y'); if (y) y.textContent = new Date().getFullYear();
})();
