"use client"

import { useState } from "react"
import type { Product } from "@/types"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"

const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Wireless Earbuds",
    price: 1299,
    description: "High-quality noise-cancelling wireless earbuds with premium sound",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop",
  },
  {
    id: "2",
    name: "Smartwatch Pro",
    price: 3999,
    description: "Advanced fitness tracking and heart rate monitoring smartwatch",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
  },
  {
    id: "3",
    name: "Bluetooth Speaker",
    price: 2499,
    description: "Portable speaker with deep bass and crystal clear sound",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
  },
  {
    id: "4",
    name: "Gaming Mouse RGB",
    price: 999,
    description: "Precision optical gaming mouse with customizable RGB lighting",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop",
  },
  {
    id: "5",
    name: "Mechanical Keyboard",
    price: 2999,
    description: "Premium RGB backlit mechanical keyboard for gaming and work",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop",
  },
  {
    id: "6",
    name: "Wireless Charger",
    price: 799,
    description: "Fast wireless charging pad compatible with all Qi devices",
    image: "https://images.unsplash.com/photo-1591290619762-9b5a56d6c35a?w=400&h=400&fit=crop",
  },
]

export default function CatalogPage() {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS)
  const [loading, setLoading] = useState(false)
  const [initializing, setInitializing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const saveMockProductsToFirestore = async () => {
    setInitializing(true)
    setError(null)
    try {
      console.log("[] Calling /api/init-data...")
      const response = await fetch("/api/init-data", {
        method: "POST",
      })

      console.log("[] Response status:", response.status)

      const contentType = response.headers.get("content-type")
      if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text()
        console.log("[] Non-JSON response:", text.substring(0, 100))
        throw new Error("Server returned invalid response. Check console for details.")
      }

      const data = await response.json()
      console.log("[] Response data:", data)

      if (response.ok) {
        setError(null)
        alert("Mock products saved to Firestore successfully!")
        setProducts(MOCK_PRODUCTS)
      } else {
        const errorMsg = data.error || "Unknown error occurred"
        console.log("[] API Error:", errorMsg)
        setError(errorMsg)
        alert("Error saving products: " + errorMsg)
      }
    } catch (error: any) {
      console.error("[] Error saving products:", error)
      const errorMsg = error.message || "Failed to save products"
      setError(errorMsg)
      alert("Error saving products: " + errorMsg)
    } finally {
      setInitializing(false)
    }
  }

  return (
    <div className="min-h-screen px-4 py-12 bg-linear-to-br from-background to-secondary/5">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="space-y-2 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold">Product Catalog</h1>
            <p className="text-muted-foreground mt-2">
              Browse our premium collection. Quick order from catalog or view details for more options.
            </p>
          </div>
          <Button onClick={saveMockProductsToFirestore} disabled={initializing} variant="outline">
            {initializing ? "Saving..." : "Save to DB"}
          </Button>
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
