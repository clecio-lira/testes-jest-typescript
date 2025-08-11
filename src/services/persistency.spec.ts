import { Persistency } from "./persistency";

describe("Percistency", () => {
  it("should return undefined", () => {
    // System under test
    const sut = new Persistency();
    expect(sut.saveOrder()).toBeUndefined();
  });

  it("should call console.log once", () => {
    const sut = new Persistency();

    const consoleSpy = jest.spyOn(console, "log");

    expect(consoleSpy).toBeUndefined();
  });
});
