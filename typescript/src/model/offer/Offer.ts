import { Discount } from "../Discount";
import { Product } from "../Product";

export abstract class Offer {
  public constructor(
    public readonly product: Product,
    public readonly argument: number,
  ) {}

  abstract calculateDiscount(quantity: number): Discount | null;
}
