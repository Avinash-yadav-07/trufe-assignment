import { adminDb } from "@/lib/firebase-admin"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    if (!adminDb) {
      console.error("[v0] Database not initialized - adminDb is null")
      return NextResponse.json(
        {
          error: "Firebase not initialized. Check server logs for details.",
        },
        { status: 503 },
      )
    }

    console.log("[v0] Starting product initialization...")

    const mockProducts = [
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

    const productsRef = adminDb.collection("products")
    for (const product of mockProducts) {
      try {
        await productsRef.doc(product.id).set(product)
        console.log(`[v0] Product ${product.id} saved`)
      } catch (err: any) {
        console.error(`[v0] Failed to save product ${product.id}:`, err)
        throw err
      }
    }

    console.log("[v0] All products initialized successfully")

    return NextResponse.json(
      {
        success: true,
        message: "6 mock products initialized",
        count: mockProducts.length,
      },
      { status: 200 },
    )
  } catch (error: any) {
    console.error("[v0] Init error:", error.message)
    console.error("[v0] Full error:", error)
    return NextResponse.json(
      {
        error: error.message || "Failed to initialize products",
        type: error.code || "UNKNOWN_ERROR",
        details: error.toString(),
      },
      { status: 500 },
    )
  }
}
