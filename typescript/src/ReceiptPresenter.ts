import { ProductUnit } from "./model/ProductUnit";

export abstract class ReceiptPresenter {
  protected readonly TOTAL_WORD: string = "Total: ";

  public constructor(protected readonly columns: number = 40) {}

  protected format2Decimals(number: number) {
    return new Intl.NumberFormat("en-UK", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(number);
  }

  protected presentQuantity(
    itemProductUnit: ProductUnit,
    itemQuantity: number,
  ): string {
    return ProductUnit.Each == itemProductUnit
      ? // TODO make sure this is the simplest way to make something similar to the java version
        new Intl.NumberFormat("en-UK", { maximumFractionDigits: 0 }).format(
          itemQuantity,
        )
      : new Intl.NumberFormat("en-UK", { minimumFractionDigits: 3 }).format(
          itemQuantity,
        );
  }

  protected getWhitespace(whitespaceSize: number): string {
    return " ".repeat(whitespaceSize);
  }

  abstract layoutTotalLine(totalPrice: number): string;

  abstract layoutDiscountLine(
    discountDescription: string,
    discountProductDescription: string,
    discountAmount: number,
  ): string;

  abstract layoutItemReceiptLine(
    itemProductName: string,
    itemProductUnit: ProductUnit,
    itemQuantity: number,
    itemPrice: number,
    itemTotalPrice: number,
  ): string;

  abstract getResult(): string;
}
