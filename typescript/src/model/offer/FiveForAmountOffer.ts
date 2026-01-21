import { Discount } from "../Discount";
import { ReceiptItem } from "../ReceiptItem";
import { SingleProductOffer } from "./SingleProductOffer";

export class FiveForAmountOffer extends SingleProductOffer {
  calculateDiscount(receiptItems: ReceiptItem[]): Discount | null {
    const receiptItem = this.getOfferReceiptItem(receiptItems);

    if (!receiptItem) return null;

    const { product, quantity } = receiptItem;
    if (quantity < 5) return null;

    const x = 5;
    const numberOfXs = Math.floor(quantity / x);

    const unitPrice = product.price;

    const discountTotal =
      unitPrice * quantity -
      (this.argument * numberOfXs + (quantity % 5) * unitPrice);
    const discount = new Discount(
      product.name,
      x + " for " + this.argument,
      discountTotal,
    );
    return discount;
  }
}
