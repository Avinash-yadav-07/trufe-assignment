"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { doc, getDoc, collection, addDoc } from "firebase/firestore"
import { db, auth } from "@/lib/firebase-config"
import type { Product } from "@/types"
import { preorderSchema } from "@/lib/validations"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import Link from "next/link"

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [quantity, setQuantity] = useState<number>(1)
  const [budget, setBudget] = useState<number | undefined>()
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const docRef = doc(db, "products", params.id as string)
        const docSnap = await getDoc(docRef)
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() } as Product)
        } else {
          setError("Product not found")
        }
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (params.id) fetchProduct()
  }, [params.id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    setSubmitting(true)

    try {
      if (!auth.currentUser) {
        router.push("/register")
        return
      }

      // Validation
      const result = preorderSchema.safeParse({
        quantity: quantity || undefined,
        budget: budget || undefined,
      })

      if (!result.success) {
        const newErrors: Record<string, string> = {}
        result.error.errors.forEach((err) => {
          newErrors[err.path[0]?.toString() || "submit"] = err.message
        })
        setErrors(newErrors)
        setSubmitting(false)
        return
      }

      // Server-side validation via API
      const apiResponse = await fetch("/api/preorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: auth.currentUser.uid,
          productId: params.id,
          quantity: quantity || undefined,
          budget: budget || undefined,
        }),
      })

      const apiData = await apiResponse.json()

      if (!apiResponse.ok) {
        setErrors({ submit: apiData.error || "Failed to submit pre-order" })
        setSubmitting(false)
        return
      }

      // Save to Firestore
      await addDoc(collection(db, "orders"), {
        userId: auth.currentUser.uid,
        productId: params.id,
        quantity: quantity || null,
        budget: budget || null,
        status: "pending",
        timestamp: Date.now(),
      })

      setSuccess(true)
      setTimeout(() => {
        router.push("/my-orders")
      }, 2000)
    } catch (err: any) {
      setErrors({ submit: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen px-4 py-12 bg-linear-to-br from-background to-secondary/5">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 h-96 animate-pulse bg-muted" />
        </div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen px-4 py-12 flex items-center justify-center bg-linear-to-br from-background to-secondary/5">
        <Card className="p-8 text-center">
          <p className="text-destructive font-medium">{error || "Product not found"}</p>
          <Link href="/catalog">
            <Button className="mt-4">Back to Catalog</Button>
          </Link>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen px-4 py-12 bg-linear-to-br from-background to-secondary/5">
      <div className="max-w-4xl mx-auto">
        <Link href="/catalog" className="text-primary hover:underline mb-6 inline-block">
          ← Back to Catalog
        </Link>

        <Card className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative w-full h-96 bg-muted rounded-lg overflow-hidden">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = "/diverse-products-still-life.png"
                }}
              />
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold">{product.name}</h1>
                <p className="text-muted-foreground">{product.description}</p>
              </div>

              <div className="text-4xl font-bold text-primary">₹{product.price}</div>

              {success && (
                <div className="p-4 rounded-lg bg-primary/10 border border-primary text-primary text-sm">
                  Pre-order submitted successfully! Redirecting...
                </div>
              )}

              {errors.submit && (
                <div className="p-4 rounded-lg bg-destructive/10 border border-destructive text-destructive text-sm">
                  {errors.submit}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Quantity</label>
                  <Input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    disabled={submitting || success}
                    className={errors.quantity ? "border-destructive" : ""}
                  />
                  {errors.quantity && <p className="text-xs text-destructive">{errors.quantity}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Or set a Budget (₹)</label>
                  <Input
                    type="number"
                    min="1"
                    placeholder="Optional"
                    value={budget || ""}
                    onChange={(e) => setBudget(e.target.value ? Number(e.target.value) : undefined)}
                    disabled={submitting || success}
                    className={errors.budget ? "border-destructive" : ""}
                  />
                  {errors.budget && <p className="text-xs text-destructive">{errors.budget}</p>}
                </div>

                <Button type="submit" className="w-full h-12 text-base" disabled={submitting || success}>
                  {submitting ? "Processing..." : "Submit Pre-Order"}
                </Button>
              </form>

              <div className="p-4 rounded-lg bg-secondary/10 border border-secondary text-sm">
                <p className="font-medium mb-2">Pre-Order Process</p>
                <ul className="space-y-1 text-sm text-muted-foreground">
                  <li>• Submit your order</li>
                  <li>• We'll confirm availability</li>
                  <li>• Payment collected before shipment</li>
                  <li>• Track your order in My Orders</li>
                </ul>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
