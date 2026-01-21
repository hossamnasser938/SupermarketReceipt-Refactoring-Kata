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

  abstract _layoutTotalLine(pricePresentation: string): void;

  layoutTotalLine(totalPrice: number) {
    let pricePresentation = this.format2Decimals(totalPrice);

    this._layoutTotalLine(pricePresentation);
  }

  abstract _layoutDiscountLine(
    discountDescription: string,
    discountProductDescription: string,
    pricePresentation: string,
  ): void;

  layoutDiscountLine(
    discountDescription: string,
    discountProductDescription: string,
    discountAmount: number,
  ) {
    let pricePresentation = this.format2Decimals(discountAmount);

    this._layoutDiscountLine(
      discountDescription,
      discountProductDescription,
      pricePresentation,
    );
  }

  abstract layoutItemReceiptLine(
    itemProductName: string,
    itemProductUnit: ProductUnit,
    itemQuantity: number,
    itemPrice: number,
    itemTotalPrice: number,
  ): void;

  abstract getResult(): string;
}
