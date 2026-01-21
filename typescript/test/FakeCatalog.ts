import { Product } from "../src/model/Product";
import { SupermarketCatalog } from "../src/model/SupermarketCatalog";

export class FakeCatalog implements SupermarketCatalog {
  private products: { [key: string]: Product } = {};

  public addProduct(product: Product): void {
    this.products[product.name] = product;
  }
}
