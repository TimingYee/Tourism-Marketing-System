import { create } from 'zustand'
import { User, Product, CartItem, Order } from '../types'

interface Store {
  user: User | null
  token: string | null
  products: Product[]
  cart: CartItem[]
  orders: Order[]
  
  setUser: (user: User | null) => void
  setToken: (token: string | null) => void
  setProducts: (products: Product[]) => void
  setCart: (cart: CartItem[]) => void
  setOrders: (orders: Order[]) => void
  
  addToCart: (item: CartItem) => void
  removeFromCart: (id: number) => void
  updateCartQuantity: (id: number, quantity: number) => void
  clearCart: () => void
  
  logout: () => void
}

export const useStore = create<Store>((set) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  products: [],
  cart: [],
  orders: [],
  
  setUser: (user) => set({ user }),
  setToken: (token) => {
    if (token) {
      localStorage.setItem('token', token)
    } else {
      localStorage.removeItem('token')
    }
    set({ token })
  },
  setProducts: (products) => set({ products }),
  setCart: (cart) => set({ cart }),
  setOrders: (orders) => set({ orders }),
  
  addToCart: (item) => set((state) => {
    const existing = state.cart.find(c => c.productId === item.productId)
    if (existing) {
      return {
        cart: state.cart.map(c =>
          c.productId === item.productId
            ? { ...c, quantity: c.quantity + item.quantity }
            : c
        )
      }
    }
    return { cart: [...state.cart, item] }
  }),
  
  removeFromCart: (id) => set((state) => ({
    cart: state.cart.filter(c => c.id !== id)
  })),
  
  updateCartQuantity: (id, quantity) => set((state) => ({
    cart: state.cart.map(c =>
      c.id === id ? { ...c, quantity } : c
    )
  })),
  
  clearCart: () => set({ cart: [] }),
  
  logout: () => {
    localStorage.removeItem('token')
    set({ user: null, token: null, cart: [], orders: [] })
  },
}))
