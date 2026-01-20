import { SupermarketCatalog } from "./SupermarketCatalog";
import { OffersByProduct, ShoppingCart } from "./ShoppingCart";
import { Product } from "./Product";
import { Receipt } from "./Receipt";
import { Offer } from "./offer/Offer";
import { SpecialOfferType } from "./offer/SpecialOfferType";
import { OfferFactory } from "./offer/OfferFactory";

export class Teller {
  private offers: OffersByProduct = {};

  public constructor(
    private readonly catalog: SupermarketCatalog,
    public readonly offerFactory: OfferFactory,
  ) {}

  public addSpecialOffer(
    offerType: SpecialOfferType,
    product: Product,
    argument: number,
  ): void {
    this.offers[product.name] = this.offerFactory.createOffer(
      offerType,
      product,
      argument,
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
