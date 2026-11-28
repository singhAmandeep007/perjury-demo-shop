/**
 * Sum of price times quantity for each line.
 * @example subtotal([{ price: 2, quantity: 3 }]) // 6
 */
export function subtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

/**
 * Cart total after a percentage discount.
 * @example total([{ price: 100, quantity: 1 }], 10) // 90
 */
export function total(items, discountPercent = 0) {
  return subtotal(items) * (1 - discountPercent / 100);
}

/**
 * Formats an amount as a dollar string with two decimals.
 * @example formatTotal(12.5) // "$12.50"
 */
export function formatTotal(amount) {
  return `$${amount.toFixed(2)}`;
}
