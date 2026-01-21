import { Receipt } from "./model/Receipt";
import { ReceiptPresenter } from "./ReceiptPresenter";
import { TextReceiptPresenter } from "./TextReceiptPresenter";

export class ReceiptPrinter {
  public constructor(private readonly columns: number = 40) {}

  public printReceipt(
    receipt: Receipt,
    receiptPresenter: ReceiptPresenter,
  ): string {
    let result = "";
    for (const item of receipt.getItems()) {
      const line = receiptPresenter.layoutItemReceiptLine(
        item.product.name,
        item.product.unit,
        item.quantity,
        item.price,
        item.totalPrice,
      );
      result += line;
    }
    for (const discount of receipt.getDiscounts()) {
      const line = receiptPresenter.layoutDiscountLine(
        discount.description,
        discount.productDescription,
        discount.discountAmount,
      );
      result += line;
    }

    const totalLine = receiptPresenter.layoutTotalLine(receipt.getTotalPrice());

    result += totalLine;

    return result;
  }
}
