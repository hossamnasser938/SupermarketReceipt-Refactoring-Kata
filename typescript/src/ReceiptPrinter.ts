import { ProductUnit } from "./model/ProductUnit";
import { ReceiptItem } from "./model/ReceiptItem";
import { Receipt } from "./model/Receipt";
import { Discount } from "./model/Discount";

export class ReceiptPrinter {
  private readonly EOL = process.platform === "win32" ? "\r\n" : "\n";

  public constructor(private readonly columns: number = 40) {}

  private getItemReceiptLine(item: ReceiptItem) {
    let price = this.format2Decimals(item.totalPrice);
    let quantity = ReceiptPrinter.presentQuantity(item);
    let name = item.product.name;
    let unitPrice = this.format2Decimals(item.price);

    let whitespaceSize = this.columns - name.length - price.length;
    let line =
      name + ReceiptPrinter.getWhitespace(whitespaceSize) + price + this.EOL;

    if (item.quantity != 1) {
      line += "  " + unitPrice + " * " + quantity + this.EOL;
    }

    return line;
  }

  private getDiscountLine(discount: Discount) {
    let line = "";
    let productPresentation = discount.productPresentation;
    let pricePresentation = this.format2Decimals(discount.discountAmount);
    let description = discount.description;
    line += description;
    line += "(";
    line += productPresentation;
    line += ")";
    line += ReceiptPrinter.getWhitespace(
      this.columns -
        3 -
        productPresentation.length -
        description.length -
        pricePresentation.length,
    );
    line += "-";
    line += pricePresentation;
    line += this.EOL;

    return line;
  }

  private getTotalLine(totalPrice: number) {
    let totalLine = "";

    let pricePresentation = this.format2Decimals(totalPrice);
    let total = "Total: ";
    let whitespace = ReceiptPrinter.getWhitespace(
      this.columns - total.length - pricePresentation.length,
    );
    totalLine += total;
    totalLine += whitespace;
    totalLine += pricePresentation;

    return totalLine;
  }

  public printReceipt(receipt: Receipt): string {
    let result = "";
    for (const item of receipt.getItems()) {
      const line = this.getItemReceiptLine(item);
      result += line;
    }
    for (const discount of receipt.getDiscounts()) {
      const line = this.getDiscountLine(discount);
      result += line;
    }

    result += this.EOL;

    const totalLine = this.getTotalLine(receipt.getTotalPrice());

    result += totalLine;

    return result;
  }

  private format2Decimals(number: number) {
    return new Intl.NumberFormat("en-UK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(number);
  }

  private static presentQuantity(item: ReceiptItem): string {
    return ProductUnit.Each == item.product.unit
      ? // TODO make sure this is the simplest way to make something similar to the java version
        new Intl.NumberFormat("en-UK", { maximumFractionDigits: 0 }).format(
          item.quantity,
        )
      : new Intl.NumberFormat("en-UK", { minimumFractionDigits: 3 }).format(
          item.quantity,
        );
  }

  private static getWhitespace(whitespaceSize: number): string {
    return " ".repeat(whitespaceSize);
  }
}
