export interface ProductCard {
  nameProduct: string;
  numberProduct: string;
  balanceProduct: string;
  detaildProduct: string;
}

export interface ProductCardResponse {
  listCard: ProductCard[];
}
