import { Product } from "./Product";
import * as _ from "lodash";
import { ProductQuantity } from "./ProductQuantity";
import { Receipt } from "./Receipt";
import { Offer } from "./offer/Offer";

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

  handleOffers(receipt: Receipt, offers: OffersByProduct): void {
    for (const productName in this.productQuantities()) {
      const productQuantity = this._productQuantities[productName];
      const quantity: number = productQuantity.quantity;
      if (offers[productName]) {
        const offer: Offer = offers[productName];

        const discount = offer.calculateDiscount(quantity);

        if (discount != null) receipt.addDiscount(discount);
      }
    }
  }
}
