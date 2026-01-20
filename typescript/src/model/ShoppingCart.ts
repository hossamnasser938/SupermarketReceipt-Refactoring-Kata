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
    quantityAsInt: number,
    offer: Offer,
    unitPrice: number,
    quantity: number,
    product: Product,
  ): Discount | null {
    const x = 2;
    if (quantityAsInt >= 2) {
      const total =
        offer.argument * Math.floor(quantityAsInt / x) +
        (quantityAsInt % 2) * unitPrice;
      const discountN = unitPrice * quantity - total;
      const discount = new Discount(
        product,
        "2 for " + offer.argument,
        discountN,
      );
      return discount;
    }
    return null;
  }

  calculateThreeForTwoDiscount(
    quantityAsInt: number,
    offer: Offer,
    unitPrice: number,
    quantity: number,
    product: Product,
    numberOfXs: number,
  ): Discount | null {
    if (quantityAsInt > 2) {
      const discountAmount =
        quantity * unitPrice -
        (numberOfXs * 2 * unitPrice + (quantityAsInt % 3) * unitPrice);
      const discount = new Discount(product, "3 for 2", discountAmount);
      return discount;
    }
    return null;
  }

  calculateTenPercentageDiscount(
    quantityAsInt: number,
    offer: Offer,
    unitPrice: number,
    quantity: number,
    product: Product,
    numberOfXs: number,
  ): Discount | null {
    const discount = new Discount(
      product,
      offer.argument + "% off",
      (quantity * unitPrice * offer.argument) / 100.0,
    );
    return discount;
  }

  calculateFiveForAmountDiscount(
    quantityAsInt: number,
    offer: Offer,
    unitPrice: number,
    quantity: number,
    product: Product,
    numberOfXs: number,
    x: number,
  ): Discount | null {
    if (quantityAsInt >= 5) {
      const discountTotal =
        unitPrice * quantity -
        (offer.argument * numberOfXs + (quantityAsInt % 5) * unitPrice);
      const discount = new Discount(
        product,
        x + " for " + offer.argument,
        discountTotal,
      );
      return discount;
    }
    return null;
  }

  handleOffers(receipt: Receipt, offers: OffersByProduct): void {
    for (const productName in this.productQuantities()) {
      const productQuantity = this._productQuantities[productName];
      const product = productQuantity.product;
      const quantity: number = this._productQuantities[productName].quantity;
      if (offers[productName]) {
        const offer: Offer = offers[productName];
        const unitPrice: number = product.price;
        let quantityAsInt = quantity;
        let discount: Discount | null = null;

        if (offer.offerType == SpecialOfferType.TwoForAmount) {
          discount = this.calculateTwoForamountDiscount(
            quantityAsInt,
            offer,
            unitPrice,
            quantity,
            product,
          );
        }

        if (offer.offerType == SpecialOfferType.ThreeForTwo) {
          const x = 3;
          const numberOfXs = Math.floor(quantityAsInt / x);
          discount = this.calculateThreeForTwoDiscount(
            quantityAsInt,
            offer,
            unitPrice,
            quantity,
            product,
            numberOfXs,
          );
        }

        if (offer.offerType == SpecialOfferType.TenPercentDiscount) {
          let x = 1;
          const numberOfXs = Math.floor(quantityAsInt / x);
          discount = this.calculateTenPercentageDiscount(
            quantityAsInt,
            offer,
            unitPrice,
            quantity,
            product,
            numberOfXs,
          );
        }

        if (offer.offerType == SpecialOfferType.FiveForAmount) {
          const x = 5;
          const numberOfXs = Math.floor(quantityAsInt / x);
          discount = this.calculateFiveForAmountDiscount(
            quantityAsInt,
            offer,
            unitPrice,
            quantity,
            product,
            numberOfXs,
            x,
          );
        }

        if (discount != null) receipt.addDiscount(discount);
      }
    }
  }
}
