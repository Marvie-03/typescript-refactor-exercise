enum OrderStatus{
    NEW = "NEW",
    PENDING = "PENDING",
    COMPLETED = "COMPLETED"
}
interface OrderItem {
    name: string,
    price: number
}

interface OrderItem {
  name: string;
  price: number;
}

class Order {
  constructor(
    public id: string,
    public status: OrderStatus,
    public items: OrderItem[]
  ) {}

  get total(): number {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }

  get discount(): number {
    const discountRates: Record<OrderStatus, number> = {
      [OrderStatus.NEW]: 0.1,
      [OrderStatus.PENDING]: 0.05,
      [OrderStatus.COMPLETED]: 0,
    };
    return this.total * discountRates[this.status];
  }

  print(): void {
    console.log(`Order ID: ${this.id}`);
    console.log(`Status: ${this.status}`);
    console.log(`Total: $${this.total}`);
  }
}