export interface User {
  uid: string
  name: string
  email: string
  createdAt: number
}

export interface Product {
  id: string
  name: string
  price: number
  description: string
  image: string
}

export interface Order {
  id: string
  userId: string
  productId: string
  quantity?: number
  budget?: number
  status: "pending" | "confirmed" | "shipped" | "delivered"
  timestamp: number
}
