export interface User {
  id: number
  email: string
  name: string
  phone?: string
  role: 'user' | 'admin'
  createdAt: string
}

export interface Product {
  id: number
  name: string
  description: string
  price: number
  stock: number
  category: string
  images: string[]
  createdAt: string
}

export interface CartItem {
  id: number
  userId: number
  productId: number
  quantity: number
  product?: Product
}

export interface OrderItem {
  id: number
  orderId: number
  productId: number
  quantity: number
  price: number
}

export interface Order {
  id: number
  userId: number
  totalAmount: number
  status: 'pending' | 'paid' | 'cancelled' | 'refunded'
  items?: OrderItem[]
  createdAt: string
  updatedAt: string
}

export interface Log {
  id: number
  adminId: number
  action: string
  target: string
  createdAt: string
}

export interface AuthResponse {
  success: boolean
  data: {
    user: User
    token: string
  }
  message?: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}
