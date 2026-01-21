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

  abstract _layoutTotalLine(formatedPrice: string): void;

  layoutTotalLine(totalPrice: number) {
    let formatedPrice = this.format2Decimals(totalPrice);

    this._layoutTotalLine(formatedPrice);
  }

  abstract _layoutDiscountLine(
    discountDescription: string,
    discountProductDescription: string,
    formatedPrice: string,
  ): void;

  layoutDiscountLine(
    discountDescription: string,
    discountProductDescription: string,
    discountAmount: number,
  ) {
    let formatedPrice = this.format2Decimals(discountAmount);

    this._layoutDiscountLine(
      discountDescription,
      discountProductDescription,
      formatedPrice,
    );
  }

  abstract _layoutItemReceiptLine(
    itemProductName: string,
    quantityPresentation: string,
    itemQuantity: number,
    formatedUnitPrice: string,
    formatedPrice: string,
  ): void;

  layoutItemReceiptLine(
    itemProductName: string,
    itemProductUnit: ProductUnit,
    itemQuantity: number,
    itemPrice: number,
    itemTotalPrice: number,
  ) {
    let formatedPrice = this.format2Decimals(itemTotalPrice);
    let quantityPresentation = this.presentQuantity(
      itemProductUnit,
      itemQuantity,
    );
    let formatedUnitPrice = this.format2Decimals(itemPrice);
    this._layoutItemReceiptLine(
      itemProductName,
      quantityPresentation,
      itemQuantity,
      formatedUnitPrice,
      formatedPrice,
    );
  }

  abstract getResult(): string;
}
