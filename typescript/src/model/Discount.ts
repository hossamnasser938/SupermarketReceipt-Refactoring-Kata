export class Discount {
  constructor(
    public readonly productPresentation: string,
    public readonly description: string,
    public readonly discountAmount: number,
  ) {}
}
