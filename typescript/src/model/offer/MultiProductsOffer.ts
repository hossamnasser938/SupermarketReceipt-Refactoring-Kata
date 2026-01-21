import { ReceiptItem } from "../ReceiptItem";
import { Offer } from "./Offer";

export abstract class MultiProductsOffer extends Offer {
  protected abstract doesApply(receiptItems: ReceiptItem[]): boolean;

  protected abstract getOfferReceiptItems(
    receiptItems: ReceiptItem[],
  ): ReceiptItem[];
}
