import { FakeCatalog } from "./FakeCatalog";
import { Product } from "../src/model/Product";
import { SupermarketCatalog } from "../src/model/SupermarketCatalog";
import { Receipt } from "../src/model/Receipt";
import { ShoppingCart } from "../src/model/ShoppingCart";
import { Teller } from "../src/model/Teller";
import { SpecialOfferType } from "../src/model/offer/SpecialOfferType";
import { ProductUnit } from "../src/model/ProductUnit";
import { ReceiptPrinter } from "../src/ReceiptPrinter";
import { assert } from "chai";
import { OfferFactory } from "../src/model/offer/OfferFactory";
import { TextReceiptPresenter } from "../src/TextReceiptPresenter";
import { HTMLReceiptPresenter } from "../src/HTMLReceiptPresenter";
const approvals = require("approvals");

const approvalConfig = {
  appendEOL: false,
};

describe("Supermarket", () => {
  approvals.mocha();

  const catalog: SupermarketCatalog = new FakeCatalog();
  let teller: Teller;

  beforeEach(() => {
    teller = new Teller(new OfferFactory());
  });

  it("No Discount", function (this: any) {
    // ARRANGE

    const apples: Product = new Product("apples", ProductUnit.Kilo, 1.99);
    catalog.addProduct(apples);

    const cart: ShoppingCart = new ShoppingCart();
    cart.addItemQuantity(apples, 2.5);

    // ACT
    const receipt: Receipt = teller.checksOutArticlesFrom(cart);

    // ASSERT
    assert.approximately(receipt.getTotalPrice(), 4.975, 0.01);
    assert.isEmpty(receipt.getDiscounts());
    assert.equal(receipt.getItems().length, 1);
    const receiptItem = receipt.getItems()[0];
    assert.equal(receiptItem.product, apples);
    assert.equal(receiptItem.price, 1.99);
    assert.approximately(receiptItem.totalPrice, 2.5 * 1.99, 0.01);
    assert.equal(receiptItem.quantity, 2.5);

    this.verify(
      new ReceiptPrinter().printReceipt(receipt, new TextReceiptPresenter()),
      approvalConfig,
    );
  });

  it("Ten percent discount", function (this) {
    // ARRANGE
    const toothbrush: Product = new Product(
      "toothbrush",
      ProductUnit.Each,
      0.99,
    );
    catalog.addProduct(toothbrush);

    teller.addSpecialOffer(
      SpecialOfferType.TenPercentDiscount,
      [toothbrush],
      10.0,
    );

    const cart: ShoppingCart = new ShoppingCart();
    cart.addItemQuantity(toothbrush, 2);

    // ACT
    const receipt: Receipt = teller.checksOutArticlesFrom(cart);

    // ASSERT
    assert.approximately(receipt.getTotalPrice(), 1.782, 0.01);
    assert.isArray(receipt.getDiscounts());
    assert.equal(receipt.getDiscounts().length, 1);
    assert.equal(receipt.getItems().length, 1);
    const receiptItem = receipt.getItems()[0];
    assert.equal(receiptItem.product, toothbrush);
    assert.equal(receiptItem.price, 0.99);
    assert.approximately(receiptItem.totalPrice, 2 * 0.99, 0.01);
    assert.equal(receiptItem.quantity, 2);

    this.verify(
      new ReceiptPrinter().printReceipt(receipt, new TextReceiptPresenter()),
      approvalConfig,
    );
  });

  it("Valid Three for two discount", function (this) {
    // ARRANGE
    const toothbrush: Product = new Product(
      "toothbrush",
      ProductUnit.Each,
      0.99,
    );
    catalog.addProduct(toothbrush);

    teller.addSpecialOffer(SpecialOfferType.ThreeForTwo, [toothbrush], 1);

    const cart: ShoppingCart = new ShoppingCart();
    cart.addItemQuantity(toothbrush, 3);

    // ACT
    const receipt: Receipt = teller.checksOutArticlesFrom(cart);

    // ASSERT
    assert.approximately(receipt.getTotalPrice(), 1.98, 0.01);
    assert.isArray(receipt.getDiscounts());
    assert.equal(receipt.getDiscounts().length, 1);
    assert.equal(receipt.getItems().length, 1);
    const receiptItem = receipt.getItems()[0];
    assert.equal(receiptItem.product, toothbrush);
    assert.equal(receiptItem.price, 0.99);
    assert.approximately(receiptItem.totalPrice, 3 * 0.99, 0.01);
    assert.equal(receiptItem.quantity, 3);

    this.verify(
      new ReceiptPrinter().printReceipt(receipt, new TextReceiptPresenter()),
      approvalConfig,
    );
  });

  it("Invalid Three for two discount", function (this) {
    // ARRANGE
    const toothbrush: Product = new Product(
      "toothbrush",
      ProductUnit.Each,
      0.99,
    );
    catalog.addProduct(toothbrush);

    teller.addSpecialOffer(SpecialOfferType.ThreeForTwo, [toothbrush], 1);

    const cart: ShoppingCart = new ShoppingCart();
    cart.addItemQuantity(toothbrush, 1);

    // ACT
    const receipt: Receipt = teller.checksOutArticlesFrom(cart);

    // ASSERT
    assert.approximately(receipt.getTotalPrice(), 0.99, 0.01);
    assert.isEmpty(receipt.getDiscounts());
    assert.equal(receipt.getItems().length, 1);
    const receiptItem = receipt.getItems()[0];
    assert.equal(receiptItem.product, toothbrush);
    assert.equal(receiptItem.price, 0.99);
    assert.approximately(receiptItem.totalPrice, 0.99, 0.01);
    assert.equal(receiptItem.quantity, 1);

    this.verify(
      new ReceiptPrinter().printReceipt(receipt, new TextReceiptPresenter()),
      approvalConfig,
    );
  });

  it("Valid Two for amount discount", function (this) {
    // ARRANGE
    const toothbrush: Product = new Product(
      "toothbrush",
      ProductUnit.Each,
      0.99,
    );
    catalog.addProduct(toothbrush);

    teller.addSpecialOffer(SpecialOfferType.TwoForAmount, [toothbrush], 1.5);

    const cart: ShoppingCart = new ShoppingCart();
    cart.addItemQuantity(toothbrush, 4);

    // ACT
    const receipt: Receipt = teller.checksOutArticlesFrom(cart);

    // ASSERT
    assert.approximately(receipt.getTotalPrice(), 3, 0.01);
    assert.isArray(receipt.getDiscounts());
    assert.equal(receipt.getDiscounts().length, 1);
    assert.equal(receipt.getItems().length, 1);
    const receiptItem = receipt.getItems()[0];
    assert.equal(receiptItem.product, toothbrush);
    assert.equal(receiptItem.price, 0.99);
    assert.approximately(receiptItem.totalPrice, 4 * 0.99, 0.01);
    assert.equal(receiptItem.quantity, 4);

    this.verify(
      new ReceiptPrinter().printReceipt(receipt, new TextReceiptPresenter()),
      approvalConfig,
    );
  });

  it("InValid Two for amount discount", function (this) {
    // ARRANGE
    const toothbrush: Product = new Product(
      "toothbrush",
      ProductUnit.Each,
      0.99,
    );
    catalog.addProduct(toothbrush);

    teller.addSpecialOffer(SpecialOfferType.TwoForAmount, [toothbrush], 1);

    const cart: ShoppingCart = new ShoppingCart();
    cart.addItemQuantity(toothbrush, 1);

    // ACT
    const receipt: Receipt = teller.checksOutArticlesFrom(cart);

    // ASSERT
    assert.approximately(receipt.getTotalPrice(), 0.99, 0.01);
    assert.isEmpty(receipt.getDiscounts());
    assert.equal(receipt.getItems().length, 1);
    const receiptItem = receipt.getItems()[0];
    assert.equal(receiptItem.product, toothbrush);
    assert.equal(receiptItem.price, 0.99);
    assert.approximately(receiptItem.totalPrice, 0.99, 0.01);
    assert.equal(receiptItem.quantity, 1);

    this.verify(
      new ReceiptPrinter().printReceipt(receipt, new TextReceiptPresenter()),
      approvalConfig,
    );
  });

  it("Valid Five for amount discount", function (this) {
    // ARRANGE
    const apples: Product = new Product("apples", ProductUnit.Kilo, 1.99);
    catalog.addProduct(apples);

    teller.addSpecialOffer(SpecialOfferType.FiveForAmount, [apples], 6.99);

    const cart: ShoppingCart = new ShoppingCart();
    cart.addItemQuantity(apples, 6);

    // ACT
    const receipt: Receipt = teller.checksOutArticlesFrom(cart);

    // ASSERT
    assert.approximately(receipt.getTotalPrice(), 6.99 + 1.99, 0.01);
    assert.isArray(receipt.getDiscounts());
    assert.equal(receipt.getDiscounts().length, 1);
    assert.equal(receipt.getItems().length, 1);
    const receiptItem = receipt.getItems()[0];
    assert.equal(receiptItem.product, apples);
    assert.equal(receiptItem.price, 1.99);
    assert.approximately(receiptItem.totalPrice, 6 * 1.99, 0.01);
    assert.equal(receiptItem.quantity, 6);

    this.verify(
      new ReceiptPrinter().printReceipt(receipt, new TextReceiptPresenter()),
      approvalConfig,
    );
  });

  it("Invalid Five for amount discount", function (this) {
    // ARRANGE
    const apples: Product = new Product("apples", ProductUnit.Kilo, 1.99);
    catalog.addProduct(apples);

    teller.addSpecialOffer(SpecialOfferType.FiveForAmount, [apples], 6.99);

    const cart: ShoppingCart = new ShoppingCart();
    cart.addItemQuantity(apples, 3);

    // ACT
    const receipt: Receipt = teller.checksOutArticlesFrom(cart);

    // ASSERT
    assert.approximately(receipt.getTotalPrice(), 3 * 1.99, 0.01);
    assert.isEmpty(receipt.getDiscounts());
    assert.equal(receipt.getItems().length, 1);
    const receiptItem = receipt.getItems()[0];
    assert.equal(receiptItem.product, apples);
    assert.equal(receiptItem.price, 1.99);
    assert.approximately(receiptItem.totalPrice, 3 * 1.99, 0.01);
    assert.equal(receiptItem.quantity, 3);

    this.verify(
      new ReceiptPrinter().printReceipt(receipt, new TextReceiptPresenter()),
      approvalConfig,
    );
  });

  it("Multiple discounts: Five for amount & Ten percen", function (this) {
    // ARRANGE
    const apples: Product = new Product("apples", ProductUnit.Kilo, 1.99);
    catalog.addProduct(apples);
    const toothbrush: Product = new Product(
      "toothbrush",
      ProductUnit.Each,
      0.99,
    );
    catalog.addProduct(toothbrush);

    teller.addSpecialOffer(SpecialOfferType.FiveForAmount, [apples], 6.99);
    teller.addSpecialOffer(
      SpecialOfferType.TenPercentDiscount,
      [toothbrush],
      10,
    );

    const cart: ShoppingCart = new ShoppingCart();
    cart.addItemQuantity(apples, 6);
    cart.addItemQuantity(toothbrush, 3);

    // ACT
    const receipt: Receipt = teller.checksOutArticlesFrom(cart);

    // ASSERT
    assert.approximately(
      receipt.getTotalPrice(),
      6.99 + 1.99 + 3 * 0.99 * 0.9,
      0.01,
    );
    assert.isArray(receipt.getDiscounts());
    assert.equal(receipt.getDiscounts().length, 2);
    assert.equal(receipt.getItems().length, 2);

    const receiptItem1 = receipt.getItems()[0];
    const receiptItem2 = receipt.getItems()[1];

    assert.equal(receiptItem1.product, apples);
    assert.equal(receiptItem1.price, 1.99);
    assert.approximately(receiptItem1.totalPrice, 6 * 1.99, 0.01);
    assert.equal(receiptItem1.quantity, 6);

    assert.equal(receiptItem2.product, toothbrush);
    assert.equal(receiptItem2.price, 0.99);
    assert.approximately(receiptItem2.totalPrice, 3 * 0.99, 0.01);
    assert.equal(receiptItem2.quantity, 3);

    this.verify(
      new ReceiptPrinter().printReceipt(receipt, new TextReceiptPresenter()),
      approvalConfig,
    );
  });

  it("Product bundle discount: one instance of the bundle - text presenter", function (this) {
    // ARRANGE
    const toothpaste: Product = new Product(
      "toothpaste",
      ProductUnit.Each,
      1.79,
    );
    catalog.addProduct(toothpaste);
    const toothbrush: Product = new Product(
      "toothbrush",
      ProductUnit.Each,
      0.99,
    );
    catalog.addProduct(toothbrush);

    teller.addSpecialOffer(
      SpecialOfferType.BundledDiscount,
      [toothpaste, toothbrush],
      10,
    );

    const cart: ShoppingCart = new ShoppingCart();
    cart.addItemQuantity(toothpaste, 1);
    cart.addItemQuantity(toothbrush, 1);

    // ACT
    const receipt: Receipt = teller.checksOutArticlesFrom(cart);

    // ASSERT
    assert.approximately(receipt.getTotalPrice(), 0.9 * (0.99 + 1.79), 0.01);
    assert.isArray(receipt.getDiscounts());
    assert.equal(receipt.getDiscounts().length, 1);
    assert.equal(receipt.getItems().length, 2);

    const receiptItem1 = receipt.getItems()[0];
    const receiptItem2 = receipt.getItems()[1];

    assert.equal(receiptItem1.product, toothpaste);
    assert.equal(receiptItem1.price, 1.79);
    assert.approximately(receiptItem1.totalPrice, 1.79, 0.01);
    assert.equal(receiptItem1.quantity, 1);

    assert.equal(receiptItem2.product, toothbrush);
    assert.equal(receiptItem2.price, 0.99);
    assert.approximately(receiptItem2.totalPrice, 0.99, 0.01);
    assert.equal(receiptItem2.quantity, 1);

    this.verify(
      new ReceiptPrinter().printReceipt(receipt, new TextReceiptPresenter()),
      approvalConfig,
    );
  });

  it("Product bundle discount: one instance of the bundle - html presenter", function (this) {
    // ARRANGE
    const toothpaste: Product = new Product(
      "toothpaste",
      ProductUnit.Each,
      1.79,
    );
    catalog.addProduct(toothpaste);
    const toothbrush: Product = new Product(
      "toothbrush",
      ProductUnit.Each,
      0.99,
    );
    catalog.addProduct(toothbrush);

    teller.addSpecialOffer(
      SpecialOfferType.BundledDiscount,
      [toothpaste, toothbrush],
      10,
    );

    const cart: ShoppingCart = new ShoppingCart();
    cart.addItemQuantity(toothpaste, 1);
    cart.addItemQuantity(toothbrush, 1);

    // ACT
    const receipt: Receipt = teller.checksOutArticlesFrom(cart);

    // ASSERT
    assert.approximately(receipt.getTotalPrice(), 0.9 * (0.99 + 1.79), 0.01);
    assert.isArray(receipt.getDiscounts());
    assert.equal(receipt.getDiscounts().length, 1);
    assert.equal(receipt.getItems().length, 2);

    const receiptItem1 = receipt.getItems()[0];
    const receiptItem2 = receipt.getItems()[1];

    assert.equal(receiptItem1.product, toothpaste);
    assert.equal(receiptItem1.price, 1.79);
    assert.approximately(receiptItem1.totalPrice, 1.79, 0.01);
    assert.equal(receiptItem1.quantity, 1);

    assert.equal(receiptItem2.product, toothbrush);
    assert.equal(receiptItem2.price, 0.99);
    assert.approximately(receiptItem2.totalPrice, 0.99, 0.01);
    assert.equal(receiptItem2.quantity, 1);

    this.verify(
      new ReceiptPrinter().printReceipt(receipt, new HTMLReceiptPresenter()),
      approvalConfig,
    );
  });

  it("Product bundle discount: exact multi instances of the bundle", function (this) {
    // ARRANGE
    const toothpaste: Product = new Product(
      "toothpaste",
      ProductUnit.Each,
      1.79,
    );
    catalog.addProduct(toothpaste);
    const toothbrush: Product = new Product(
      "toothbrush",
      ProductUnit.Each,
      0.99,
    );
    catalog.addProduct(toothbrush);

    teller.addSpecialOffer(
      SpecialOfferType.BundledDiscount,
      [toothpaste, toothbrush],
      10,
    );

    const cart: ShoppingCart = new ShoppingCart();
    cart.addItemQuantity(toothpaste, 3);
    cart.addItemQuantity(toothbrush, 3);

    // ACT
    const receipt: Receipt = teller.checksOutArticlesFrom(cart);

    // ASSERT
    assert.approximately(
      receipt.getTotalPrice(),
      3 * 0.9 * (0.99 + 1.79),
      0.01,
    );
    assert.isArray(receipt.getDiscounts());
    assert.equal(receipt.getDiscounts().length, 1);
    assert.equal(receipt.getItems().length, 2);

    const receiptItem1 = receipt.getItems()[0];
    const receiptItem2 = receipt.getItems()[1];

    assert.equal(receiptItem1.product, toothpaste);
    assert.equal(receiptItem1.price, 1.79);
    assert.approximately(receiptItem1.totalPrice, 3 * 1.79, 0.01);
    assert.equal(receiptItem1.quantity, 3);

    assert.equal(receiptItem2.product, toothbrush);
    assert.equal(receiptItem2.price, 0.99);
    assert.approximately(receiptItem2.totalPrice, 3 * 0.99, 0.01);
    assert.equal(receiptItem2.quantity, 3);

    this.verify(
      new ReceiptPrinter().printReceipt(receipt, new TextReceiptPresenter()),
      approvalConfig,
    );
  });

  it("Product bundle discount: not exact multi instances of the bundle", function (this) {
    // ARRANGE
    const toothpaste: Product = new Product(
      "toothpaste",
      ProductUnit.Each,
      1.79,
    );
    catalog.addProduct(toothpaste);
    const toothbrush: Product = new Product(
      "toothbrush",
      ProductUnit.Each,
      0.99,
    );
    catalog.addProduct(toothbrush);

    teller.addSpecialOffer(
      SpecialOfferType.BundledDiscount,
      [toothpaste, toothbrush],
      10,
    );

    const cart: ShoppingCart = new ShoppingCart();
    cart.addItemQuantity(toothpaste, 3);
    cart.addItemQuantity(toothbrush, 2);

    // ACT
    const receipt: Receipt = teller.checksOutArticlesFrom(cart);

    // ASSERT
    assert.approximately(
      receipt.getTotalPrice(),
      1.79 + 2 * 0.9 * (0.99 + 1.79),
      0.01,
    );
    assert.isArray(receipt.getDiscounts());
    assert.equal(receipt.getDiscounts().length, 1);
    assert.equal(receipt.getItems().length, 2);

    const receiptItem1 = receipt.getItems()[0];
    const receiptItem2 = receipt.getItems()[1];

    assert.equal(receiptItem1.product, toothpaste);
    assert.equal(receiptItem1.price, 1.79);
    assert.approximately(receiptItem1.totalPrice, 3 * 1.79, 0.01);
    assert.equal(receiptItem1.quantity, 3);

    assert.equal(receiptItem2.product, toothbrush);
    assert.equal(receiptItem2.price, 0.99);
    assert.approximately(receiptItem2.totalPrice, 2 * 0.99, 0.01);
    assert.equal(receiptItem2.quantity, 2);

    this.verify(
      new ReceiptPrinter().printReceipt(receipt, new TextReceiptPresenter()),
      approvalConfig,
    );
  });
});
