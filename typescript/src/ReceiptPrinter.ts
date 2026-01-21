import { ProductUnit } from "./model/ProductUnit";
import { ReceiptItem } from "./model/ReceiptItem";
import { Receipt } from "./model/Receipt";
import { Discount } from "./model/Discount";

export class ReceiptPrinter {
  private readonly EOL = process.platform === "win32" ? "\r\n" : "\n";

  public constructor(private readonly columns: number = 40) {}

  private getItemReceiptLine(
    itemQuantity: number,
    itemQuantityPresentation: string,
    itemPrice: number,
    itemTotalPrice: number,
    itemProductName: string,
  ) {
    let price = this.format2Decimals(itemTotalPrice);
    let quantity = itemQuantityPresentation;
    let name = itemProductName;
    let unitPrice = this.format2Decimals(itemPrice);

    let whitespaceSize = this.columns - name.length - price.length;
    let line =
      name + ReceiptPrinter.getWhitespace(whitespaceSize) + price + this.EOL;

    if (itemQuantity != 1) {
      line += "  " + unitPrice + " * " + quantity + this.EOL;
    }

    return line;
  }

  private getDiscountLine(
    discountDescription: string,
    discountProductPresentation: string,
    discountAmount: number,
  ) {
    let line = "";
    let pricePresentation = this.format2Decimals(discountAmount);
    line += discountDescription;
    line += "(";
    line += discountProductPresentation;
    line += ")";
    line += ReceiptPrinter.getWhitespace(
      this.columns -
        3 -
        discountProductPresentation.length -
        discountDescription.length -
        pricePresentation.length,
    );
    line += "-";
    line += pricePresentation;
    line += this.EOL;

    return line;
  }

  private getTotalLine(totalPrice: number) {
    let totalLine = this.EOL;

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
      const line = this.getItemReceiptLine(
        item.quantity,
        ReceiptPrinter.presentQuantity(item),
        item.price,
        item.totalPrice,
        item.product.name,
      );
      result += line;
    }
    for (const discount of receipt.getDiscounts()) {
      const line = this.getDiscountLine(
        discount.description,
        discount.productPresentation,
        discount.discountAmount,
      );
      result += line;
    }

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
