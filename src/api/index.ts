import axios from 'axios'
import { User, Product, Order, CartItem, ApiResponse, AuthResponse } from '../types'

const api = axios.create({
  baseURL: '/api',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const authApi = {
  register: (email: string, password: string, name: string, phone?: string) =>
    api.post<AuthResponse>('/auth/register', { email, password, name, phone }),
  
  login: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { email, password }),
  
  getProfile: () =>
    api.get<ApiResponse<User>>('/auth/me'),
  
  updateProfile: (name: string, phone: string) =>
    api.put<ApiResponse<User>>('/auth/me', { name, phone }),
}

export const productApi = {
  getProducts: (params?: { keyword?: string; category?: string; minPrice?: number; maxPrice?: number }) =>
    api.get<ApiResponse<Product[]>>('/products', { params }),
  
  getProduct: (id: number) =>
    api.get<ApiResponse<Product>>(`/products/${id}`),
  
  createProduct: (data: Omit<Product, 'id' | 'createdAt'>) =>
    api.post<ApiResponse<Product>>('/products', data),
  
  updateProduct: (id: number, data: Omit<Product, 'id' | 'createdAt'>) =>
    api.put<ApiResponse<Product>>(`/products/${id}`, data),
  
  deleteProduct: (id: number) =>
    api.delete(`/products/${id}`),
}

export const orderApi = {
  getOrders: () =>
    api.get<ApiResponse<Order[]>>('/orders'),
  
  getOrder: (id: number) =>
    api.get<ApiResponse<Order>>(`/orders/${id}`),
  
  createOrder: (items: { productId: number; quantity: number; price: number }[], totalAmount: number) =>
    api.post<ApiResponse<{ orderId: number; totalAmount: number; status: string }>>('/orders', { items, totalAmount }),
  
  updateOrderStatus: (id: number, status: string) =>
    api.put<ApiResponse<Order>>(`/orders/${id}`, { status }),
}

export const cartApi = {
  getCart: () =>
    api.get<ApiResponse<CartItem[]>>('/cart'),
  
  addToCart: (productId: number, quantity: number) =>
    api.post('/cart', { productId, quantity }),
  
  updateCartItem: (id: number, quantity: number) =>
    api.put(`/cart/${id}`, { quantity }),
  
  deleteCartItem: (id: number) =>
    api.delete(`/cart/${id}`),
  
  clearCart: () =>
    api.delete('/cart'),
}

export const adminApi = {
  getLogs: () =>
    api.get<ApiResponse<any[]>>('/admin/logs'),
  
  getUsers: () =>
    api.get<ApiResponse<User[]>>('/admin/users'),
  
  updateUserRole: (id: number, role: string) =>
    api.put<ApiResponse<User>>(`/admin/users/${id}`, { role }),
}
