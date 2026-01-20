import { Product } from "./Product";

export interface SupermarketCatalog {
  addProduct(product: Product): void;
}
