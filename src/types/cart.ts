export interface ICartItem {
  id: string;
  productId: string;
  productName: string;
  productPrice: number;
  quantity: number;
  productImage: string;
}

export interface ICart {
  id: string;
  userId: string;
  items: ICartItem[];
}

export interface ICartState {
  isLoading: boolean;
  cart: ICart | null;
  userId: string;
  error: any;
  isUpdating: boolean;
}

export interface IAddItemCart {
  productId: string;
  quantity: number;
}

export interface IUpdateItemCart {
  productId: string;
  quantity: string;
}
