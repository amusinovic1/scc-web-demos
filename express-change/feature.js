const form = document.querySelector('#conversion');
const output = document.querySelector('#convert-output');
const amountField = document.querySelector('#convert-amount');
const rateField = document.querySelector('#convert-rate');

form.addEventListener('input', () => { output.textContent = ''; });
form.addEventListener('submit', event => {
  event.preventDefault();
  const amount = Number(amountField.value.replace(',', '.'));
  const rate = Number(rateField.value.replace(',', '.'));
  const total = amount * rate;
  if (amount <= 0 || rate <= 0 || !Number.isFinite(total) || total >= 1e15) {
    output.textContent = 'Unesi važeći iznos i kurs veći od nule.';
    return;
  }
  output.textContent = `Procjena bez naknade: ${total.toFixed(2).replace('.', ',')} KM`;
});
