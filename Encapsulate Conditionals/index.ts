interface Order {
    status: 'PENDING' | 'PROCESSSING' | 'COMPLETED',
    

}

if (order.status === "PENDING" || order.status === "PROCESSING") {
  applyDiscount(order, 0.1);
}
