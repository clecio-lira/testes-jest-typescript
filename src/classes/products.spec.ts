import { Product } from "./products";

const createSut = (name: string, price: number) => {
  return new Product(name, price);
};

describe("Product", () => {
  afterEach(() => jest.clearAllMocks());

  it("should have properties name and price", () => {
    const sut = createSut("camisa", 49.9);
    expect(sut).toHaveProperty("name", "camisa");
    expect(sut.price).toBeCloseTo(49.9);
  });
});
