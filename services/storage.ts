
import { User, Product, UserRole, UserStatus } from '../types';

const USERS_KEY = 'qdashboard_users';
const PRODUCTS_KEY = 'qdashboard_products';
const AUTH_KEY = 'qdashboard_auth';

const defaultUsers: User[] = [
  { id: '1', name: 'Ricardo Santos', email: 'ricardo@qdashboard.com', role: UserRole.ADMIN, status: UserStatus.ACTIVE, lastLogin: '2023-10-25 14:30' },
  { id: '2', name: 'Ana Beatriz', email: 'ana.b@qdashboard.com', role: UserRole.EDITOR, status: UserStatus.ACTIVE, lastLogin: '2023-10-26 09:15' },
  { id: '3', name: 'Marcos Vinicius', email: 'marcos.v@qdashboard.com', role: UserRole.VIEWER, status: UserStatus.INACTIVE, lastLogin: '2023-09-12 11:00' },
];

const defaultProducts: Product[] = [
  { id: 'p1', name: 'Monitor UltraWide 34"', category: 'Hardware', price: 2499.90, stock: 15, status: 'In Stock' },
  { id: 'p2', name: 'Teclado Mecânico RGB', category: 'Periféricos', price: 450.00, stock: 3, status: 'Low Stock' },
  { id: 'p3', name: 'Cadeira Gamer Ergonômica', category: 'Móveis', price: 1200.00, stock: 0, status: 'Out of Stock' },
];

export const storage = {
  getUsers: (): User[] => {
    const data = localStorage.getItem(USERS_KEY);
    if (!data) {
      localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
      return defaultUsers;
    }
    return JSON.parse(data);
  },
  saveUsers: (users: User[]) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },
  getProducts: (): Product[] => {
    const data = localStorage.getItem(PRODUCTS_KEY);
    if (!data) {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(defaultProducts));
      return defaultProducts;
    }
    return JSON.parse(data);
  },
  saveProducts: (products: Product[]) => {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  },
  getAuth: () => {
    const data = localStorage.getItem(AUTH_KEY);
    return data ? JSON.parse(data) : null;
  },
  setAuth: (auth: any) => {
    localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
  },
  clearAuth: () => {
    localStorage.removeItem(AUTH_KEY);
  }
};
