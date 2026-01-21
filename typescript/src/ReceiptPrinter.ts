import { Receipt } from "./model/Receipt";
import { ReceiptPresenter } from "./ReceiptPresenter";
import { TextReceiptPresenter } from "./TextReceiptPresenter";

export class ReceiptPrinter {
  private readonly receiptPresenter: ReceiptPresenter =
    new TextReceiptPresenter(this.columns);

  public constructor(private readonly columns: number = 40) {}

  public printReceipt(receipt: Receipt): string {
    let result = "";
    for (const item of receipt.getItems()) {
      const line = this.receiptPresenter.getItemReceiptLine(
        item.product.name,
        item.product.unit,
        item.quantity,
        item.price,
        item.totalPrice,
      );
      result += line;
    }
    for (const discount of receipt.getDiscounts()) {
      const line = this.receiptPresenter.getDiscountLine(
        discount.description,
        discount.productDescription,
        discount.discountAmount,
      );
      result += line;
    }

    const totalLine = this.receiptPresenter.getTotalLine(
      receipt.getTotalPrice(),
    );

    result += totalLine;

    return result;
  }
}
