export type IProductType = {
  product_id: string;
  product_name: string;
  product_price: number;
  product_image: string;
  product_quantity: number;
  product_description: string;
  product_created_at: Date | string | null;
  product_updated_at: Date | string | null;
};

export type IProductState = {
  isLoading: boolean;
  products: IProductType[];
  product: IProductType | null;
  error: string | null;
};
