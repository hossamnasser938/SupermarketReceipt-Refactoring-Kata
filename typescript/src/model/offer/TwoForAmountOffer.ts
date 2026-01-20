import { Discount } from "../Discount";
import { Offer } from "./Offer";

export class TwoForAmountOffer extends Offer {
  calculateDiscount(quantity: number): Discount | null {
    const x = 2;

    if (quantity < 2) return null;

    const unitPrice = this.product.price;

    const total =
      this.argument * Math.floor(quantity / x) + (quantity % 2) * unitPrice;
    const discountN = unitPrice * quantity - total;
    const discount = new Discount(
      this.product,
      "2 for " + this.argument,
      discountN,
    );
    return discount;
  }
}
