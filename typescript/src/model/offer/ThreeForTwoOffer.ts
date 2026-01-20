import { Discount } from "../Discount";
import { Offer } from "./Offer";

export class ThreeForTwoOffer extends Offer {
  calculateDiscount(quantity: number): Discount | null {
    if (quantity <= 2) return null;

    const x = 3;
    const numberOfXs = Math.floor(quantity / x);

    const unitPrice = this.product.price;

    const discountAmount =
      quantity * unitPrice -
      (numberOfXs * 2 * unitPrice + (quantity % 3) * unitPrice);
    const discount = new Discount(this.product, "3 for 2", discountAmount);
    return discount;
  }
}
