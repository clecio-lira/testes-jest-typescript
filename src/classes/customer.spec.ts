import { EnterpriseCustomer, IndividualCustomer } from "./customer";

const createIndividualCustomer = (
  firstName: string,
  lastName: string,
  cpf: string
): IndividualCustomer => {
  return new IndividualCustomer(firstName, lastName, cpf);
};

const createEnterpriseCustomer = (
  name: string,
  cnpj: string
): EnterpriseCustomer => {
  return new EnterpriseCustomer(name, cnpj);
};

afterEach(() => jest.clearAllMocks());

describe("Individual Customer", () => {
  it("should have firstname, lastname and cpf", () => {
    const sut = createIndividualCustomer("teste", "teste", "12345678900");
    expect(sut).toHaveProperty("firstName", "teste");
    expect(sut).toHaveProperty("lastName", "teste");
    expect(sut).toHaveProperty("cpf", "12345678900");
  });

  it("should have methods to get name and idn", () => {
    const sut = createIndividualCustomer("teste", "teste", "12345678900");
    expect(sut.getName()).toBe("teste teste");
    expect(sut.getIDN()).toBe("12345678900");
  });
});

describe("Enterprise Customer", () => {
  it("should have name and cnpj", () => {
    const sut = createEnterpriseCustomer("teste", "12345678900");
    expect(sut).toHaveProperty("name", "teste");
    expect(sut).toHaveProperty("cnpj", "12345678900");
  });

  it("should have methods to get name and idn", () => {
    const sut = createIndividualCustomer("teste", "teste", "12345678900");
    expect(sut.getName()).toBe("teste teste");
    expect(sut.getIDN()).toBe("12345678900");
  });
});
