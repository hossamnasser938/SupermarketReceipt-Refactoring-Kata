import { Product } from "../Product";
import { FiveForAmountOffer } from "./FiveForAmountOffer";
import { Offer } from "./Offer";
import { SpecialOfferType } from "./SpecialOfferType";
import { TenPercentDiscountOffer } from "./TenPercentDiscountOffer";
import { ThreeForTwoOffer } from "./ThreeForTwoOffer";
import { TwoForAmountOffer } from "./TwoForAmountOffer";

export class OfferFactory {
  createOffer(
    offerType: SpecialOfferType,
    product: Product,
    argument: number,
  ): Offer {
    switch (offerType) {
      case SpecialOfferType.FiveForAmount:
        return new FiveForAmountOffer(product, argument);
      case SpecialOfferType.TenPercentDiscount:
        return new TenPercentDiscountOffer(product, argument);
      case SpecialOfferType.ThreeForTwo:
        return new ThreeForTwoOffer(product, argument);
      case SpecialOfferType.TwoForAmount:
        return new TwoForAmountOffer(product, argument);
      default:
        throw new Error(`Unknown offerType: ${offerType}`);
    }
  }
}
