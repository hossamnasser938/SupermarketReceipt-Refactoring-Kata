import { Discount } from "../Discount";
import { Offer } from "./Offer";

export class TenPercentDiscountOffer extends Offer {
  calculateDiscount(quantity: number): Discount | null {
    const unitPrice = this.product.price;

    const discount = new Discount(
      this.product,
      this.argument + "% off",
      (quantity * unitPrice * this.argument) / 100.0,
    );

    return discount;
  }
}
