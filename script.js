const navItems = document.querySelectorAll('.nav-item');
const views = document.querySelectorAll('.view');

function showView(id) {
  navItems.forEach(n => n.classList.remove('active'));
  views.forEach(v => v.classList.remove('view--active'));

  const btn = document.querySelector(`.nav-item[data-target="${id}"]`);
  const view = document.getElementById(id);

  btn.classList.add('active');
  view.classList.add('view--active');
}

navItems.forEach(btn => {
  btn.addEventListener('click', () => showView(btn.dataset.target));
});

const orderAmount = document.getElementById('orderAmount');
const compPercent = document.getElementById('compPercent');
const compFixed = document.getElementById('compFixed');
const compResult = document.getElementById('compResult');
const refundResult = document.getElementById('refundResult');
const calcBtn = document.getElementById('calcBtn');

function calculate() {
  const order = parseFloat(orderAmount.value) || 0;
  const percent = parseFloat(compPercent.value) || 0;
  const fixed = parseFloat(compFixed.value) || 0;

  const percentComp = (order * percent) / 100;
  const totalComp = percentComp + fixed;

  compResult.textContent = totalComp.toFixed(2);
  refundResult.textContent = (order + totalComp).toFixed(2);
}

if (calcBtn) calcBtn.addEventListener('click', calculate);

window.addEventListener('DOMContentLoaded', () => {
  const activeBtn = document.querySelector('.nav-item.active');
  const target = activeBtn ? activeBtn.dataset.target : navItems[0].dataset.target;
  if (target) showView(target);
});