import { Discount } from "../Discount";
import { ReceiptItem } from "../ReceiptItem";
import { MultiProductsOffer } from "./MultiProductsOffer";

export class ProductBundleDiscountOffer extends MultiProductsOffer {
  protected doesApply(receiptItems: ReceiptItem[]): boolean {
    return this.products.every((product) =>
      receiptItems.some((receiptItem) => receiptItem.product === product),
    );
  }

  protected getOfferReceiptItems(receiptItems: ReceiptItem[]) {
    return receiptItems.filter((receiptItem) =>
      this.products.some((product) => product === receiptItem.product),
    );
  }

  private getProductPresentation(offerReceiptItems: ReceiptItem[]): string {
    return offerReceiptItems
      .map((offerReceiptItem) => offerReceiptItem.product.name)
      .join(", ");
  }

  private getNumberOfOfferInstances(offerReceiptItems: ReceiptItem[]) {
    return Math.min(
      ...offerReceiptItems.map((offerReceiptItem) => offerReceiptItem.quantity),
    );
  }

  calculateDiscount(receiptItems: ReceiptItem[]): Discount | null {
    if (!this.doesApply(receiptItems)) return null;

    const offerReceiptItems = this.getOfferReceiptItems(receiptItems);

    const numberOfOfferInstances =
      this.getNumberOfOfferInstances(offerReceiptItems);

    const priceBeforeDiscount = offerReceiptItems.reduce(
      (acc, offerReceiptItem) => acc + offerReceiptItem.price,
      0,
    );

    const discountAmount =
      (numberOfOfferInstances * priceBeforeDiscount * this.argument) / 100;

    return new Discount(
      this.getProductPresentation(offerReceiptItems),
      "bundle",
      discountAmount,
    );
  }
}
