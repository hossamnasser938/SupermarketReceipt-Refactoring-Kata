import { ProductUnit } from "./model/ProductUnit";
import { ReceiptPresenter } from "./ReceiptPresenter";

export class TextReceiptPresenter extends ReceiptPresenter {
  private readonly EOL = process.platform === "win32" ? "\r\n" : "\n";

  getTotalLine(totalPrice: number): string {
    let totalLine = this.EOL;

    let pricePresentation = this.format2Decimals(totalPrice);
    let total = "Total: ";
    let whitespace = this.getWhitespace(
      this.columns - total.length - pricePresentation.length,
    );
    totalLine += total;
    totalLine += whitespace;
    totalLine += pricePresentation;

    return totalLine;
  }

  getDiscountLine(
    discountDescription: string,
    discountProductDescription: string,
    discountAmount: number,
  ): string {
    let line = "";
    let pricePresentation = this.format2Decimals(discountAmount);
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

    return line;
  }

  getItemReceiptLine(
    itemProductName: string,
    itemProductUnit: ProductUnit,
    itemQuantity: number,
    itemPrice: number,
    itemTotalPrice: number,
  ): string {
    let price = this.format2Decimals(itemTotalPrice);
    let quantity = this.presentQuantity(itemProductUnit, itemQuantity);
    let name = itemProductName;
    let unitPrice = this.format2Decimals(itemPrice);

    let whitespaceSize = this.columns - name.length - price.length;
    let line = name + this.getWhitespace(whitespaceSize) + price + this.EOL;

    if (itemQuantity != 1) {
      line += "  " + unitPrice + " * " + quantity + this.EOL;
    }

    return line;
  }
}
