import { Product } from "./Product";
import * as _ from "lodash";
import { ProductQuantity } from "./ProductQuantity";
import { Receipt } from "./Receipt";
import { Offer } from "./offer/Offer";

type ProductQuantities = { [productName: string]: ProductQuantity };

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

  handleOffers(receipt: Receipt, offers: Offer[]): void {
    for (const offer of offers) {
      const discount = offer.calculateDiscount(receipt.getItems());
      if (discount != null) receipt.addDiscount(discount);
    }
  }
}
