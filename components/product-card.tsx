"use client"

import { useState } from "react"
import type { Product } from "@/types"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { QuickOrderModal } from "@/components/quick-order-modal"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow">
        <div className="relative w-full h-48 bg-muted">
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
        <div className="p-4 space-y-4">
          <div className="space-y-2">
            <h3 className="font-semibold text-lg line-clamp-2">{product.name}</h3>
            <p className="text-muted-foreground text-sm line-clamp-2">{product.description}</p>
          </div>
          <div className="space-y-3">
            <div className="text-2xl font-bold text-primary">₹{product.price}</div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                className="flex-1 bg-transparent"
                onClick={() => setIsModalOpen(true)}
              >
                Place Order
              </Button>
              <Link href={`/catalog/${product.id}`} className="flex-1">
                <Button size="sm" className="w-full">
                  Details
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Card>

      <QuickOrderModal product={product} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  )
}
