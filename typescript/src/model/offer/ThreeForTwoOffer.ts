import { Discount } from "../Discount";
import { ReceiptItem } from "../ReceiptItem";
import { SingleProductOffer } from "./SingleProductOffer";

export class ThreeForTwoOffer extends SingleProductOffer {
  calculateDiscount(receiptItems: ReceiptItem[]): Discount | null {
    const receiptItem = this.getReceiptItem(receiptItems);

    if (!receiptItem) return null;

    const { product, quantity } = receiptItem;

    if (quantity <= 2) return null;

    const x = 3;
    const numberOfXs = Math.floor(quantity / x);

    const unitPrice = product.price;

    const discountAmount =
      quantity * unitPrice -
      (numberOfXs * 2 * unitPrice + (quantity % 3) * unitPrice);
    const discount = new Discount(product, "3 for 2", discountAmount);
    return discount;
  }
}
