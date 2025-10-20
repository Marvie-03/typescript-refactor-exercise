class Order {
  constructor(
    public id: string,
    public status: string,
    public total: number,
    public items: any[]
  ) {}

  print() {
    console.log('Order ID:', this.id);
    console.log('Status:', this.status);
    console.log('Items:', this.items);
    console.log('Total:', this.total);
  }

  getDiscount() {
    if (this.status === 'NEW') {
      return this.total * 0.1;
    } else if (this.status === 'PENDING') {
      return this.total * 0.05;
    } else {
      return 0;
    }
  }
}
