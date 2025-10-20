function canApplyDiscount(order: Order): boolean {
  return ["PENDING", "PROCESSING"].includes(order.status);
}

if (canApplyDiscount(order)) {
  applyDiscount(order, 0.1);
}
