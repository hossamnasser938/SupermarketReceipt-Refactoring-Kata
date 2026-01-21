import { ProductUnit } from "./model/ProductUnit";
import { ReceiptPresenter } from "./ReceiptPresenter";

export class TextReceiptPresenter extends ReceiptPresenter {
  private readonly EOL = process.platform === "win32" ? "\r\n" : "\n";
  private result: string = "";

  layoutTotalLine(totalPrice: number) {
    let pricePresentation = this.format2Decimals(totalPrice);

    const whitespaceSize =
      this.columns - this.TOTAL_WORD.length - pricePresentation.length;
    const whitespace = this.getWhitespace(whitespaceSize);

    let line = this.EOL;

    line += this.TOTAL_WORD;
    line += whitespace;
    line += pricePresentation;

    this.result += line;
  }

  layoutDiscountLine(
    discountDescription: string,
    discountProductDescription: string,
    discountAmount: number,
  ) {
    let pricePresentation = this.format2Decimals(discountAmount);

    let line = "";
    line += discountDescription;
    line += "(";
    line += discountProductDescription;
    line += ")";
    line += this.getWhitespace(
      this.columns -
        3 -
        discountProductDescription.length -
        discountDescription.length -
        pricePresentation.length,
    );
    line += "-";
    line += pricePresentation;
    line += this.EOL;

    this.result += line;
  }

  layoutItemReceiptLine(
    itemProductName: string,
    itemProductUnit: ProductUnit,
    itemQuantity: number,
    itemPrice: number,
    itemTotalPrice: number,
  ) {
    let price = this.format2Decimals(itemTotalPrice);
    let quantity = this.presentQuantity(itemProductUnit, itemQuantity);
    let unitPrice = this.format2Decimals(itemPrice);

    let whitespaceSize = this.columns - itemProductName.length - price.length;
    const whiteSpace = this.getWhitespace(whitespaceSize);

    let line = itemProductName + whiteSpace + price + this.EOL;

    if (itemQuantity != 1) {
      line += "  " + unitPrice + " * " + quantity + this.EOL;
    }

    this.result += line;
  }

  getResult(): string {
    return this.result;
  }
}
