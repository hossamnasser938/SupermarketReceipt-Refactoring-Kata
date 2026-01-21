import { ReceiptPresenter } from "./ReceiptPresenter";

export class HTMLReceiptPresenter extends ReceiptPresenter {
  private result: string = "";

  _layoutTotalLine(formatedPrice: string): void {
    this.result += `<div class="total-line">`;
    this.result += `<span class="total-label">${this.TOTAL_WORD}</span>`;
    this.result += `<span class="total-price">${formatedPrice}</span>`;
    this.result += `</div>`;
  }

  _layoutDiscountLine(
    discountDescription: string,
    discountProductDescription: string,
    formatedPrice: string,
  ): void {
    this.result += `<div class="discount-line">`;
    this.result += `<span class="discount-description">${this.escapeHtml(discountDescription)}</span>`;
    this.result += `<span class="discount-product">(${this.escapeHtml(discountProductDescription)})</span>`;
    this.result += `<span class="discount-amount">-${formatedPrice}</span>`;
    this.result += `</div>`;
  }

  _layoutItemReceiptLine(
    itemProductName: string,
    quantityPresentation: string,
    itemQuantity: number,
    formatedUnitPrice: string,
    formatedPrice: string,
  ): void {
    this.result += `<div class="item-line">`;
    this.result += `<span class="item-name">${this.escapeHtml(itemProductName)}</span>`;
    this.result += `<span class="item-price">${formatedPrice}</span>`;
    this.result += `</div>`;

    if (itemQuantity != 1) {
      this.result += `<div class="item-details">`;
      this.result += `<span class="unit-price">${formatedUnitPrice}</span>`;
      this.result += `<span class="multiply"> * </span>`;
      this.result += `<span class="quantity">${quantityPresentation}</span>`;
      this.result += `</div>`;
    }
  }

  getResult(): string {
    return `<div class="receipt">${this.result}</div>`;
  }

  private escapeHtml(text: string): string {
    const map: { [key: string]: string } = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    };
    return text.replace(/[&<>"']/g, (m) => map[m]);
  }
}