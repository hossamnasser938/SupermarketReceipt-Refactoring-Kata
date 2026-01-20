import { Discount } from "../Discount";
import { Offer } from "./Offer";

export class FiveForAmountOffer extends Offer {
  calculateDiscount(quantity: number): Discount | null {
    if (quantity < 5) return null;

    const x = 5;
    const numberOfXs = Math.floor(quantity / x);

    const unitPrice = this.product.price;

    const discountTotal =
      unitPrice * quantity -
      (this.argument * numberOfXs + (quantity % 5) * unitPrice);
    const discount = new Discount(
      this.product,
      x + " for " + this.argument,
      discountTotal,
    );
    return discount;
  }
}
