import { SupermarketCatalog } from "./SupermarketCatalog";
import { ShoppingCart } from "./ShoppingCart";
import { Product } from "./Product";
import { Receipt } from "./Receipt";
import { SpecialOfferType } from "./offer/SpecialOfferType";
import { OfferFactory } from "./offer/OfferFactory";
import { Offer } from "./offer/Offer";

export class Teller {
  private offers: Offer[] = [];

  public constructor(public readonly offerFactory: OfferFactory) {}

  public addSpecialOffer(
    offerType: SpecialOfferType,
    products: Product[],
    argument: number,
  ): void {
    this.offers.push(
      this.offerFactory.createOffer(offerType, products, argument),
    );
  }

  public checksOutArticlesFrom(theCart: ShoppingCart): Receipt {
    const receipt = new Receipt();
    const productQuantities = theCart.getItems();
    for (let pq of productQuantities) {
      let p = pq.product;
      let quantity = pq.quantity;
      receipt.addProduct(p, quantity);
    }
    theCart.handleOffers(receipt, this.offers);

    return receipt;
  }
}
