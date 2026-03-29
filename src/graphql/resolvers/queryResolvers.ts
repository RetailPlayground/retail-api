import { getProducts } from "../../modules/products/product.service";

export const queryResolvers = {
  hello: () => "Hello world",
  products: () => getProducts(),
};
