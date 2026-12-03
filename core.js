/* ===== core.js — مشترک بین pay / ticket / features ===== */
(() => {
const SK = window.SK = {
  API: 'https://api-sidkashop.amirsidka.workers.dev',
  CARD: '6219 8614 5364 0772',
  OWNER: 'امیرمحمد یوسفی',
  SPAM: 60 * 1000, TIMEOUT: 120000, TRIES: 3,
  P: { /* شناسه: [نام, قیمت به تومان] */
    'viax-1d': ['اشتراک یک‌روزه ویاکس', 15000],
    'viax-1w': ['اشتراک یک‌هفته ویاکس', 70000],
    'viax-1m': ['اشتراک یک‌ماهه ویاکس', 230000],
    'viax-perm': ['اشتراک دائم ویاکس', 350000],
    'thumb': ['طراحی تامنیل یوتیوب', 50000],
    'tgprofile': ['طراحی پروفایل کانال تلگرام', 50000],
    'custom-panel': ['ساخت پنل اختصاصی', 900000]
  },
  T: { bot: 'طراحی ربات تلگرام', web: 'طراحی سایت' }
};
const d = document;
SK.$ = i => d.getElementById(i);
SK.code = () => Array.from({ length: 6 }, () => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[Math.random() * 36 | 0]).join('');
SK.msg = (t, c) => { const s = SK.$('statusMsg'); if (s) { s.textContent = t; s.className = 'status-msg ' + (c || ''); } };
SK.wait = k => { let l = 0; try { l = +localStorage.getItem(k) || 0; } catch (e) {} const r = SK.SPAM - (Date.now() - l); return r > 0 ? Math.ceil(r / 1000) : 0; };
SK.stamp = k => { try { localStorage.setItem(k, Date.now()); } catch (e) {} };
SK.err = r => r === 'timeout' ? '⏰ زمان ارسال طولانی شد. لطفاً VPN و اینترنت را بررسی کنید'
  : r === 'network' ? '❌ خطای شبکه. لطفاً VPN را روشن کنید و دوباره تلاش کنید'
  : '❌ ' + r + '. لطفاً دوباره تلاش کنید';
SK.home = () => { try { window.close(); } catch (e) {} setTimeout(() => { location.href = './'; }, 250); };

/* تم (همان انتخاب صفحه اصلی) */
try { if (localStorage.getItem('th') === 'light') d.body.classList.remove('dark'); } catch (e) {}

/* آدرس تمیز روی دامنه واقعی: /pay  (روی لوکال همان pay.html می‌ماند) */
if (/\.html$/.test(location.pathname) && /^https?:$/.test(location.protocol) &&
    location.hostname.includes('.') && !/^\d+(\.\d+){3}$/.test(location.hostname)) {
  try { history.replaceState(null, '', location.pathname.slice(0, -5) + location.search); } catch (e) {}
}

/* ارسال با تلاش مجدد (بدون شمارش دوبل) */
SK.post = (fd, o) => {
  let n = 0;
  const go = () => {
    const x = new XMLHttpRequest(); let over = 0;
    const bad = r => { if (over++) return; n++; if (n < SK.TRIES) { o.retry && o.retry(n); setTimeout(go, 2000); } else o.fail(r); };
    x.timeout = SK.TIMEOUT;
    if (o.prog) x.upload.onprogress = e => e.lengthComputable && o.prog(e.loaded, e.total);
    x.onload = () => { if (over) return;
      try { const j = JSON.parse(x.responseText); if (x.status === 200 && j.ok) { over = 1; o.ok(); } else bad(j.description || 'HTTP ' + x.status); }
      catch (e) { bad('پاسخ نامعتبر از سرور'); } };
    x.onerror = () => bad('network'); x.ontimeout = () => bad('timeout');
    x.open('POST', SK.API); x.send(fd);
  };
  go();
};

/* صفحه‌ی موفقیت (تیک انیمیشنی + ذرات + شمارش معکوس) */
SK.ok = o => {
  const P = [['top:10%;left:10%;width:8px;height:8px;animation:fa 3s ease-in-out infinite;', ''], ['top:20%;right:15%;width:10px;height:10px;animation:fb 4s ease-in-out infinite;opacity:.3;', 'background:var(--success);'], ['bottom:30%;left:20%;width:6px;height:6px;animation:fc 3.5s ease-in-out infinite;opacity:.5;', ''], ['top:60%;right:10%;width:8px;height:8px;animation:fa 2.8s ease-in-out infinite;opacity:.35;', 'background:var(--success);'], ['bottom:15%;right:25%;width:7px;height:7px;animation:fb 4.2s ease-in-out infinite;opacity:.45;', ''], ['top:40%;left:5%;width:5px;height:5px;animation:fc 3.2s ease-in-out infinite;opacity:.25;', 'background:var(--text);'], ['top:75%;left:30%;width:9px;height:9px;animation:fa 3.7s ease-in-out infinite;opacity:.4;', ''], ['bottom:40%;right:5%;width:8px;height:8px;animation:fb 3.1s ease-in-out infinite;opacity:.35;', 'background:var(--success);']];
  d.body.innerHTML = '';
  const w = d.createElement('div'); w.className = 'success-wrapper';
  w.innerHTML = '<div class="success-particles">' + P.map(p => '<div class="particle" style="' + p[0] + p[1] + '"></div>').join('') + '</div>' +
  '<div class="success-card"><div class="success-icon-wrap"><div class="success-ripple"></div><div class="success-ripple"></div><div class="success-icon-inner"><svg width="28" height="28" viewBox="0 0 52 52"><circle cx="26" cy="26" r="24" fill="none" stroke="var(--success)" stroke-width="3" stroke-dasharray="151" stroke-dashoffset="151" style="animation:drawCircle .4s ease .3s forwards"/><path d="M15 27 L23 36 L38 17" fill="none" stroke="var(--success)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="35" stroke-dashoffset="35" style="animation:drawCheck .3s ease .7s forwards"/></svg></div></div>' +
  '<h2 class="success-title">' + o.title + '</h2><p class="success-sub">' + o.sub + '</p>' +
  '<div class="tracking-box"><div class="tracking-label">🔢 کد پیگیری</div><div class="tracking-code">' + o.tc + '</div><div class="tracking-hint">این کد را نزد خود نگه دارید</div></div>' +
  (o.amount ? '<div class="amount-box"><div class="amount-label">💰 مبلغ پرداختی</div><div class="amount-value">' + o.amount + '</div><div class="amount-currency">تومان</div></div>' : '') +
  '<div class="support-text"><span>' + o.icon + '</span><span>' + o.support + '</span></div>' +
  '<div class="countdown-wrap"><div class="countdown-bar"><div class="countdown-fill"></div></div><p class="countdown-text">🔄 بازگشت خودکار در <span class="countdown-num" id="timer">15</span> ثانیه</p></div>' +
  '<button class="btn-back" id="backBtn">🏠 بازگشت به سایت</button></div>';
  d.body.appendChild(w);
  SK.$('backBtn').onclick = SK.home;
  let t = 15; const iv = setInterval(() => {
    t--; const e = SK.$('timer');
    if (e) { e.textContent = t; if (t <= 5) e.style.color = 'var(--error)'; }
    if (t <= 0) { clearInterval(iv); SK.home(); }
  }, 1000);
};
})();
