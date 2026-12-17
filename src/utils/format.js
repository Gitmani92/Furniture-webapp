export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-RS', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
}

export function getOriginalPrice(price, discountPercentage) {
  if (!discountPercentage || discountPercentage <= 0) return price;
  return price / (1 - discountPercentage / 100);
}