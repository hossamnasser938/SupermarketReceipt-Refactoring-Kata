import { Product } from "../Product";
import { ReceiptItem } from "../ReceiptItem";
import { Offer } from "./Offer";

export abstract class SingleProductOffer extends Offer {
  constructor(
    public readonly products: Product[],
    public readonly argument: number,
  ) {
    super(products, argument);

    if (products.length !== 1)
      throw new Error(
        `SingleProductOffer must have exactly one product - got ${products.length}`,
      );
  }

  protected getDiscountProduct(): Product {
    return this.products[0];
  }

  protected getOfferReceiptItem(
    receiptItems: ReceiptItem[],
  ): ReceiptItem | undefined {
    const product = this.getDiscountProduct();
    return receiptItems.find((receiptItem) => receiptItem.product === product);
  }
}
