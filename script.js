
document.getElementById('monthly').addEventListener('input', calculate);
document.getElementById('months').addEventListener('input', calculate);

function calculate() {
  const monthly = parseInt(document.getElementById('monthly').value) || 0;
  const months = parseInt(document.getElementById('months').value) || 0;
  const total = monthly * months;
  const formatted = new Intl.NumberFormat('ko-KR').format(total);
  document.getElementById('total').innerText = `총 수령액: ₩${formatted}`;
}
