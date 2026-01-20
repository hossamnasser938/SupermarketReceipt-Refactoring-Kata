import { Discount } from "../Discount";
import { Product } from "../Product";
import { ReceiptItem } from "../ReceiptItem";

export abstract class Offer {
  public constructor(
    public readonly products: Product[],
    public readonly argument: number,
  ) {}

  abstract calculateDiscount(productQuantities: ReceiptItem[]): Discount | null;
}
