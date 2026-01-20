import { Product } from "./Product";
import { SupermarketCatalog } from "./SupermarketCatalog";
import * as _ from "lodash";
import { ProductQuantity } from "./ProductQuantity";
import { Discount } from "./Discount";
import { Receipt } from "./Receipt";
import { Offer } from "./Offer";
import { SpecialOfferType } from "./SpecialOfferType";

type ProductQuantities = { [productName: string]: ProductQuantity };
export type OffersByProduct = { [productName: string]: Offer };

export class ShoppingCart {
  private readonly items: ProductQuantity[] = [];
  _productQuantities: ProductQuantities = {};

  getItems(): ProductQuantity[] {
    return _.clone(this.items);
  }

  addItem(product: Product): void {
    this.addItemQuantity(product, 1.0);
  }

  productQuantities(): ProductQuantities {
    return this._productQuantities;
  }

  public addItemQuantity(product: Product, quantity: number): void {
    let productQuantity = new ProductQuantity(product, quantity);
    this.items.push(productQuantity);
    let currentQuantity = this._productQuantities[product.name];
    if (currentQuantity) {
      this._productQuantities[product.name] = this.increaseQuantity(
        product,
        currentQuantity,
        quantity,
      );
    } else {
      this._productQuantities[product.name] = productQuantity;
    }
  }

  private increaseQuantity(
    product: Product,
    productQuantity: ProductQuantity,
    quantity: number,
  ) {
    return new ProductQuantity(product, productQuantity.quantity + quantity);
  }

  calculateTwoForamountDiscount(
    offer: Offer,
    unitPrice: number,
    quantity: number,
    product: Product,
  ): Discount | null {
    const x = 2;

    if (quantity < 2) return null;

    const total =
      offer.argument * Math.floor(quantity / x) + (quantity % 2) * unitPrice;
    const discountN = unitPrice * quantity - total;
    const discount = new Discount(
      product,
      "2 for " + offer.argument,
      discountN,
    );
    return discount;
  }

  calculateThreeForTwoDiscount(
    unitPrice: number,
    quantity: number,
    product: Product,
  ): Discount | null {
    if (quantity <= 2) return null;

    const x = 3;
    const numberOfXs = Math.floor(quantity / x);

    const discountAmount =
      quantity * unitPrice -
      (numberOfXs * 2 * unitPrice + (quantity % 3) * unitPrice);
    const discount = new Discount(product, "3 for 2", discountAmount);
    return discount;
  }

  calculateTenPercentageDiscount(
    offer: Offer,
    unitPrice: number,
    quantity: number,
    product: Product,
  ): Discount | null {
    const discount = new Discount(
      product,
      offer.argument + "% off",
      (quantity * unitPrice * offer.argument) / 100.0,
    );
    return discount;
  }

  calculateFiveForAmountDiscount(
    offer: Offer,
    unitPrice: number,
    quantity: number,
    product: Product,
  ): Discount | null {
    if (quantity < 5) return null;

    const x = 5;
    const numberOfXs = Math.floor(quantity / x);

    const discountTotal =
      unitPrice * quantity -
      (offer.argument * numberOfXs + (quantity % 5) * unitPrice);
    const discount = new Discount(
      product,
      x + " for " + offer.argument,
      discountTotal,
    );
    return discount;
  }

  handleOffers(receipt: Receipt, offers: OffersByProduct): void {
    for (const productName in this.productQuantities()) {
      const productQuantity = this._productQuantities[productName];
      const product = productQuantity.product;
      const quantity: number = this._productQuantities[productName].quantity;
      if (offers[productName]) {
        const offer: Offer = offers[productName];
        const unitPrice: number = product.price;
        let discount: Discount | null = null;

        if (offer.offerType == SpecialOfferType.TwoForAmount) {
          discount = this.calculateTwoForamountDiscount(
            offer,
            unitPrice,
            quantity,
            product,
          );
        }

        if (offer.offerType == SpecialOfferType.ThreeForTwo) {
          discount = this.calculateThreeForTwoDiscount(
            unitPrice,
            quantity,
            product,
          );
        }

        if (offer.offerType == SpecialOfferType.TenPercentDiscount) {
          discount = this.calculateTenPercentageDiscount(
            offer,
            unitPrice,
            quantity,
            product,
          );
        }

        if (offer.offerType == SpecialOfferType.FiveForAmount) {
          discount = this.calculateFiveForAmountDiscount(
            offer,
            unitPrice,
            quantity,
            product,
          );
        }

        if (discount != null) receipt.addDiscount(discount);
      }
    }
  }
}
