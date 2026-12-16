// ISMS move-in campaign page: live order summary and campaign label on the order form.
// The page works without this script; the summary then shows the default choice (one year, paid upfront each year).
document.querySelectorAll('form[data-movein]').forEach((f) => {
  const d = f.dataset, lang = document.documentElement.lang || 'en';
  const num = (n) => {
    if (lang === 'en') return n.toLocaleString('en-US');
    const s = String(n);
    if (lang === 'et' && n < 10000) return s;
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  };
  const money = (n) => d.money.replace('{n}', num(n));
  const box = document.querySelector('.mi-summary');
  const paint = () => {
    const monthly = f.elements.billing.value === 'monthly', audit = f.elements['internal-audit'].checked;
    const pr = f.querySelector('input[name="period-years"]:checked'), years = pr ? +pr.value : 1;
    const sub = years * (monthly ? 12 * +d.monthly : +d.annual);
    const reg = years * (monthly ? 12 * +d.monthlyRegular : +d.annualRegular) + (audit ? +d.auditRegular : 0);
    const total = sub + (audit ? +d.audit : 0);
    if (!box) return;
    box.querySelectorAll('[data-sum-plan]').forEach((r) => { r.hidden = r.dataset.sumPlan !== (monthly ? 'monthly' : 'annual'); });
    box.querySelector('[data-sum-audit]').hidden = !audit;
    if (pr) box.querySelector('[data-sum-period]').textContent = pr.closest('label').textContent.trim();
    box.querySelector('[data-sum-sub="monthly"]').textContent = (12 * years) + ' × ' + money(+d.monthly);
    box.querySelector('[data-sum-sub="annual"]').textContent = (years > 1 ? years + ' × ' : '') + money(+d.annual);
    box.querySelector('[data-sum-total]').textContent = money(total);
    box.querySelector('[data-sum-regular]').textContent = money(reg);
    box.querySelector('[data-sum-save]').textContent = d.save.replace('{n}', money(reg - total));
  };
  f.addEventListener('change', paint);
  paint();
  // Campaign labels from the landing link, so an order can be traced to the message that brought it.
  const q = new URLSearchParams(location.search), c = f.querySelector('[data-movein-campaign]');
  if (c) c.value = ['source', 'medium', 'campaign', 'content'].map((k) => (q.get('utm_' + k) || '').slice(0, 80)).filter(Boolean).join(' / ');
});
