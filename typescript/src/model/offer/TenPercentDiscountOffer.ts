import { Discount } from "../Discount";
import { ReceiptItem } from "../ReceiptItem";
import { SingleProductOffer } from "./SingleProductOffer";

export class TenPercentDiscountOffer extends SingleProductOffer {
  calculateDiscount(receiptItems: ReceiptItem[]): Discount | null {
    const receiptItem = this.getReceiptItem(receiptItems);

    if (!receiptItem) return null;

    const { product, quantity } = receiptItem;

    const unitPrice = product.price;

    const discount = new Discount(
      product,
      this.argument + "% off",
      (quantity * unitPrice * this.argument) / 100.0,
    );

    return discount;
  }
}
