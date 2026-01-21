export class Discount {
  constructor(
    public readonly productDescription: string,
    public readonly description: string,
    public readonly discountAmount: number,
  ) {}
}
