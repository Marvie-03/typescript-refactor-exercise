interface Product {
  name: string;
  price: number;
}

enum DiscountCode {
  SAVE10 = "SAVE10",
  SAVE20 = "SAVE20",
}

const DISCOUNT_RATES: Record<DiscountCode, number> = {
  [DiscountCode.SAVE10]: 0.1,
  [DiscountCode.SAVE20]: 0.2,
};

function calculateSubtotal(products: Product[]): number {
  return products.reduce((sum, p) => sum + p.price, 0);
}

function applyDiscount(subtotal: number, code?: DiscountCode): number {
  if (!code || !(code in DISCOUNT_RATES)) return subtotal;
  const discount = DISCOUNT_RATES[code];
  return subtotal - subtotal * discount;
}

export function calculateTotal(products: Product[], code?: DiscountCode): number {
  const subtotal = calculateSubtotal(products);
  const total = applyDiscount(subtotal, code);
  console.log(`Final price: ${total}`);
  return total;
}

calculateTotal(
  [
    { name: "Book", price: 10 },
    { name: "Pen", price: 5 },
  ],
  DiscountCode.SAVE10
);
