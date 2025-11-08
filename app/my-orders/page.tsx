"use client"

import { useEffect, useState } from "react"
import { auth, db } from "@/lib/firebase-config"
import { collection, query, where, getDocs, doc, getDoc } from "firebase/firestore"
import { useRouter } from "next/navigation"
import type { Order, Product } from "@/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<(Order & { productName: string; productImage: string })[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        if (!auth.currentUser) {
          router.push("/register")
          return
        }

        const q = query(collection(db, "orders"), where("userId", "==", auth.currentUser.uid))
        const querySnapshot = await getDocs(q)
        const ordersData: (Order & { productName: string; productImage: string })[] = []

        for (const orderDoc of querySnapshot.docs) {
          const order = { id: orderDoc.id, ...orderDoc.data() } as Order

          // Fetch product details
          const productRef = doc(db, "products", order.productId)
          const productSnap = await getDoc(productRef)

          if (productSnap.exists()) {
            const product = productSnap.data() as Product
            ordersData.push({
              ...order,
              productName: product.name,
              productImage: product.image,
            })
          }
        }

        setOrders(ordersData.sort((a, b) => b.timestamp - a.timestamp))
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen px-4 py-12 bg-linear-to-br from-background to-secondary/5">
        <div className="max-w-4xl mx-auto space-y-4">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="h-32 animate-pulse bg-muted" />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen px-4 py-12 flex items-center justify-center bg-linear-to-br from-background to-secondary/5">
        <Card className="p-8 text-center">
          <p className="text-destructive font-medium">Error: {error}</p>
        </Card>
      </div>
    )
  }

  if (!auth.currentUser) {
    return (
      <div className="min-h-screen px-4 py-12 flex items-center justify-center bg-linear-to-br from-background to-secondary/5">
        <Card className="p-8 text-center max-w-md">
          <p className="text-lg font-medium mb-4">Please sign in to view your orders</p>
          <Link href="/register">
            <Button>Sign In</Button>
          </Link>
        </Card>
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen px-4 py-12 flex items-center justify-center bg-linear-to-br from-background to-secondary/5">
        <Card className="p-8 text-center max-w-md">
          <p className="text-lg font-medium mb-2">No orders yet</p>
          <p className="text-muted-foreground mb-4">Start pre-ordering products from our catalog</p>
          <Link href="/catalog">
            <Button>Browse Catalog</Button>
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen px-4 py-12 bg-linear-to-br from-background to-secondary/5">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold">My Orders</h1>
          <p className="text-muted-foreground">Track your pre-orders</p>
        </div>

        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id} className="p-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="relative w-full md:w-24 h-24 bg-muted rounded-lg overflow-hidden shrink-0">
                  <Image
                    src={order.productImage || "/placeholder.svg"}
                    alt={order.productName}
                    fill
                    className="object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = "/diverse-products-still-life.png"
                    }}
                  />
                </div>

                <div className="flex-1 space-y-2">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <h3 className="text-lg font-semibold">{order.productName}</h3>
                    <div
                      className={`text-sm font-medium px-3 py-1 rounded-full w-fit ${
                        order.status === "pending"
                          ? "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400"
                          : order.status === "confirmed"
                            ? "bg-blue-500/20 text-blue-700 dark:text-blue-400"
                            : order.status === "shipped"
                              ? "bg-purple-500/20 text-purple-700 dark:text-purple-400"
                              : "bg-green-500/20 text-green-700 dark:text-green-400"
                      }`}
                    >
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row md:gap-8 gap-4 text-sm text-muted-foreground">
                    {order.quantity && (
                      <div>
                        <p className="font-medium text-foreground">Quantity</p>
                        <p>{order.quantity}</p>
                      </div>
                    )}
                    {order.budget && (
                      <div>
                        <p className="font-medium text-foreground">Budget</p>
                        <p>₹{order.budget}</p>
                      </div>
                    )}
                    <div>
                      <p className="font-medium text-foreground">Order Date</p>
                      <p>{new Date(order.timestamp).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Link href="/catalog">
          <Button variant="outline" className="w-full bg-transparent">
            Continue Shopping
          </Button>
        </Link>
      </div>
    </div>
  )
}
