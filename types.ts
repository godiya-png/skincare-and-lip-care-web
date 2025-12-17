
export interface User {
  firstName: string;
  lastName: string;
  email: string;
  isAuthenticated: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: 'skincare' | 'lipcare';
  subCategory: string;
  price: number;
  description: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type AuthMode = 'login' | 'signup';
