import { Discount } from "../Discount";
import { ReceiptItem } from "../ReceiptItem";
import { SingleProductOffer } from "./SingleProductOffer";

export class TwoForAmountOffer extends SingleProductOffer {
  calculateDiscount(receiptItems: ReceiptItem[]): Discount | null {
    const receiptItem = this.getOfferReceiptItem(receiptItems);

    if (!receiptItem) return null;

    const { product, quantity } = receiptItem;

    const x = 2;

    if (quantity < 2) return null;

    const unitPrice = product.price;

    const total =
      this.argument * Math.floor(quantity / x) + (quantity % 2) * unitPrice;
    const discountN = unitPrice * quantity - total;
    const discount = new Discount(
      product.name,
      "2 for " + this.argument,
      discountN,
    );
    return discount;
  }
}
