import { Receipt } from "./model/Receipt";
import { ReceiptPresenter } from "./ReceiptPresenter";

export class ReceiptPrinter {
  public printReceipt(
    receipt: Receipt,
    receiptPresenter: ReceiptPresenter,
  ): string {
    for (const item of receipt.getItems()) {
      receiptPresenter.layoutItemReceiptLine(
        item.product.name,
        item.product.unit,
        item.quantity,
        item.price,
        item.totalPrice,
      );
    }
    for (const discount of receipt.getDiscounts()) {
      receiptPresenter.layoutDiscountLine(
        discount.description,
        discount.productDescription,
        discount.discountAmount,
      );
    }

    receiptPresenter.layoutTotalLine(receipt.getTotalPrice());

    return receiptPresenter.getResult();
  }
}
