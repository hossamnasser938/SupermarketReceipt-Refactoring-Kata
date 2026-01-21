import { Product } from "../Product";
import { ProductBundleDiscountOffer } from "./ProductBundleDiscountOffer";
import { FiveForAmountOffer } from "./FiveForAmountOffer";
import { Offer } from "./Offer";
import { SpecialOfferType } from "./SpecialOfferType";
import { TenPercentDiscountOffer } from "./TenPercentDiscountOffer";
import { ThreeForTwoOffer } from "./ThreeForTwoOffer";
import { TwoForAmountOffer } from "./TwoForAmountOffer";

export class OfferFactory {
  createOffer(
    offerType: SpecialOfferType,
    products: Product[],
    argument: number,
  ): Offer {
    switch (offerType) {
      case SpecialOfferType.FiveForAmount:
        return new FiveForAmountOffer(products, argument);
      case SpecialOfferType.TenPercentDiscount:
        return new TenPercentDiscountOffer(products, argument);
      case SpecialOfferType.ThreeForTwo:
        return new ThreeForTwoOffer(products, argument);
      case SpecialOfferType.TwoForAmount:
        return new TwoForAmountOffer(products, argument);
      case SpecialOfferType.BundledDiscount:
        return new ProductBundleDiscountOffer(products, argument);
      default:
        throw new Error(`Unknown offerType: ${offerType}`);
    }
  }
}
