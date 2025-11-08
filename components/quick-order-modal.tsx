"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { auth, db } from "@/lib/firebase-config"
import { collection, addDoc } from "firebase/firestore"
import type { Product } from "@/types"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { preorderSchema } from "@/lib/validations"

interface QuickOrderModalProps {
  product: Product
  isOpen: boolean
  onClose: () => void
}

export function QuickOrderModal({ product, isOpen, onClose }: QuickOrderModalProps) {
  const router = useRouter()
  const [quantity, setQuantity] = useState<number>(1)
  const [budget, setBudget] = useState<number | undefined>()
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})
    setSubmitting(true)

    try {
      if (!auth.currentUser) {
        router.push("/register")
        onClose()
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

      const apiResponse = await fetch("/api/preorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: auth.currentUser.uid,
          productId: product.id,
          productName: product.name,
          quantity: quantity || undefined,
          budget: budget || undefined,
        }),
      })

      const apiData = await apiResponse.json()

      if (!apiResponse.ok) {
        setErrors({ submit: apiData.error || "Failed to submit order" })
        setSubmitting(false)
        return
      }

      await addDoc(collection(db, "orders"), {
        userId: auth.currentUser.uid,
        productId: product.id,
        productName: product.name,
        quantity: quantity || null,
        budget: budget || null,
        status: "pending",
        timestamp: Date.now(),
      })

      setSuccess(true)
      setTimeout(() => {
        onClose()
        router.push("/my-orders")
      }, 1500)
    } catch (err: any) {
      setErrors({ submit: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md">
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Quick Order</h2>
            <p className="text-sm text-muted-foreground">{product.name}</p>
          </div>

          {success && (
            <div className="p-4 rounded-lg bg-primary/10 border border-primary text-primary text-sm">
              Order placed successfully! Redirecting to My Orders...
            </div>
          )}

          {errors.submit && (
            <div className="p-4 rounded-lg bg-destructive/10 border border-destructive text-destructive text-sm">
              {errors.submit}
            </div>
          )}

          {!success && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Quantity</label>
                <Input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  disabled={submitting}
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
                  disabled={submitting}
                  className={errors.budget ? "border-destructive" : ""}
                />
                {errors.budget && <p className="text-xs text-destructive">{errors.budget}</p>}
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={onClose}
                  disabled={submitting}
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1" disabled={submitting}>
                  {submitting ? "Processing..." : "Place Order"}
                </Button>
              </div>
            </form>
          )}
        </div>
      </Card>
    </div>
  )
}
