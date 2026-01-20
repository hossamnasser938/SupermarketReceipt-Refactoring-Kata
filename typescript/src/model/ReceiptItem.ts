import { Product } from "./Product";

export class ReceiptItem {
  public constructor(
    public readonly product: Product,
    public readonly quantity: number,
  ) {}

  get price() {
    return this.product.price;
  }

  get totalPrice() {
    return this.price * this.quantity;
  }
}
