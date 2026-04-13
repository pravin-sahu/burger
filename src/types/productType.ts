export type productType = {
  id: number;
  name: string;
  price: number;

  category: string;
  type: string;
};

export type productCartType = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  totalBill?: number;
  optimizedBill?: number;

  category: string;
  type: string;
};
