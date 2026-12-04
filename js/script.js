const form = document.getElementById('discount-form');
const priceInput = document.getElementById('price');
const discountInput = document.getElementById('discount');

const priceError = document.getElementById('price-error');
const discountError = document.getElementById('discount-error');
const finalPrice = document.getElementById('final-price');
const savings = document.getElementById('savings');
const appliedDiscount = document.getElementById('applied-discount');

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2
  }).format(amount);

// Keep validation separate so the calculation function stays easy to reuse.
function validateInputs(price, discount) {
  let valid = true;
  priceError.textContent = '';
  discountError.textContent = '';

  if (priceInput.value.trim() === '' || !Number.isFinite(price) || price <= 0) {
    priceError.textContent = 'Enter a valid price greater than zero.';
    valid = false;
  }

  if (discountInput.value.trim() === '' || !Number.isFinite(discount) ||
      discount < 0 || discount > 100) {
    discountError.textContent = 'Enter a percentage between 0 and 100.';
    valid = false;
  }

  return valid;
}

function calculateDiscountedPrice(price, discountPercentage) {
  const discountAmount = price * (discountPercentage / 100);
  return {
    discountAmount,
    finalAmount: price - discountAmount
  };
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const price = Number(priceInput.value);
  const discount = Number(discountInput.value);

  if (!validateInputs(price, discount)) return;

  const result = calculateDiscountedPrice(price, discount);
  finalPrice.textContent = formatCurrency(result.finalAmount);
  savings.textContent = formatCurrency(result.discountAmount);
  appliedDiscount.textContent = `${discount}%`;
});

// Clear a field's message as the user corrects it.
priceInput.addEventListener('input', () => { priceError.textContent = ''; });
discountInput.addEventListener('input', () => { discountError.textContent = ''; });
