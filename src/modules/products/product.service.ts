import type { Product } from "./product.types";

const products: Product[] = [
  { id: "1", name: "Notebook", price: 4.99 },
  { id: "2", name: "Coffee Mug", price: 12.5 },
  { id: "3", name: "Desk Lamp", price: 29.99 },
  { id: "4", name: "Wireless Mouse", price: 24.9 },
];

export function getProducts(): Product[] {
  return products;
}
