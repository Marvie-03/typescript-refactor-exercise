interface Order {
    items: OrderItem[]
    customerId: string,
    discountCode: string,
}
interface OrderItem {
    price: number,
    quantity: number
}
function getDiscount(x: string): number{
    return (x as unknown) as number;
}
// function processOrder(order: Order) {
//     // Validate order
//     if (!order.items || order.items.length === 0) {
//         throw new Error("Order must have items");
//     }
//     if (!order.customerId) {
//         throw new Error("Order must have a customer");
//     }

//     // Calculate total
//     let total = 0;
//     for (const item of order.items) {
//         total += item.price * item.quantity;
//     }

//     // Apply discount
//     if (order.discountCode) {
//         const discount = getDiscount(order.discountCode);
//         total = total - (total * discount);
//     }

//     return total;
// }


function processOrder(order: Order): number {
  validateOrder(order);
  const subtotal = calculateSubtotal(order.items);
  return applyDiscount(subtotal, order.discountCode);
}

function validateOrder(order: Order): void {
  if (!order.items || order.items.length === 0) {
    throw new Error("Order must have items");
  }
  if (!order.customerId) {
    throw new Error("Order must have a customer");
  }
}

function calculateSubtotal(items: OrderItem[]): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function applyDiscount(amount: number, discountCode?: string): number {
  if (!discountCode) return amount;
  const discount = getDiscount(discountCode);
  return amount * (1 - discount);
}
2