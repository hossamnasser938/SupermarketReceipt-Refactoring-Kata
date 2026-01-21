import { ProductUnit } from "./model/ProductUnit";
import { ReceiptPresenter } from "./ReceiptPresenter";

export class TextReceiptPresenter extends ReceiptPresenter {
  private readonly EOL = process.platform === "win32" ? "\r\n" : "\n";
  private result: string = "";

  _layoutTotalLine(formatedPrice: string) {
    const whitespaceSize =
      this.columns - this.TOTAL_WORD.length - formatedPrice.length;
    const whitespace = this.getWhitespace(whitespaceSize);

    let line = this.EOL;

    line += this.TOTAL_WORD;
    line += whitespace;
    line += formatedPrice;

    this.result += line;
  }

  _layoutDiscountLine(
    discountDescription: string,
    discountProductDescription: string,
    formatedPrice: string,
  ) {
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
        formatedPrice.length,
    );
    line += "-";
    line += formatedPrice;
    line += this.EOL;

    this.result += line;
  }

  _layoutItemReceiptLine(
    itemProductName: string,
    quantityPresentation: string,
    itemQuantity: number,
    formatedUnitPrice: string,
    formatedPrice: string,
  ) {
    let whitespaceSize =
      this.columns - itemProductName.length - formatedPrice.length;
    const whiteSpace = this.getWhitespace(whitespaceSize);

    let line = itemProductName + whiteSpace + formatedPrice + this.EOL;

    if (itemQuantity != 1) {
      line +=
        "  " + formatedUnitPrice + " * " + quantityPresentation + this.EOL;
    }

    this.result += line;
  }

  getResult(): string {
    return this.result;
  }
}
