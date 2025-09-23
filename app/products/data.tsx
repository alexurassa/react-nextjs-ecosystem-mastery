export interface Product {
  id: string;
  name: string;
  totalStock: number;
  costPerItem: number;
}

export const productsData: Product[] = [
  { id: "93923", name: "Coke", totalStock: 40, costPerItem: 8 },
  { id: "939dak", name: "Pepsi", totalStock: 40, costPerItem: 8 },
  { id: "939kda", name: "Fanta Orange", totalStock: 40, costPerItem: 8 },
];
