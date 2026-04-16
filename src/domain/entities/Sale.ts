export class Sale {
  constructor(
    public productId: number,
    public nodeId: number,
    public date: Date,
    public quantity: number
  ) {}

  accumulate(qty: number) {
    this.quantity += qty;
  }
}