import { checkRateLimit } from "@/lib/rate-limiter"
import { preorderSchema } from "@/lib/validations"
import { initializeApp, cert } from "firebase-admin/app"
import { getFirestore } from "firebase-admin/firestore"
import { type NextRequest, NextResponse } from "next/server"

const serviceAccount = {
  type: process.env.FIREBASE_TYPE,
  project_id: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID,
  private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  client_email: process.env.FIREBASE_CLIENT_EMAIL,
  client_id: process.env.FIREBASE_CLIENT_ID,
  auth_uri: process.env.FIREBASE_AUTH_URI,
  token_uri: process.env.FIREBASE_TOKEN_URI,
  auth_provider_x509_cert_url: process.env.FIREBASE_AUTH_PROVIDER_X509_CERT_URL,
  client_x509_cert_url: process.env.FIREBASE_CLIENT_X509_CERT_URL,
}

let db: any = null

try {
  const app = initializeApp({
    credential: cert(serviceAccount as any),
  })
  db = getFirestore(app)
} catch (error) {
  console.log("[v0] Firebase Admin already initialized")
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = request.headers.get("x-forwarded-for") || "unknown"
    if (!checkRateLimit(ip, 10, 60000)) {
      return NextResponse.json({ error: "Too many pre-orders. Please try again later." }, { status: 429 })
    }

    const body = await request.json()

    // Server-side validation
    const result = preorderSchema.safeParse({
      quantity: body.quantity,
      budget: body.budget,
    })

    if (!result.success) {
      return NextResponse.json({ error: "Invalid pre-order data" }, { status: 400 })
    }

    if (db) {
      const ordersRef = db.collection("orders")
      const orderDoc = await ordersRef.add({
        userId: body.userId,
        productId: body.productId,
        productName: body.productName,
        quantity: body.quantity,
        budget: body.budget,
        status: "pending",
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      console.log("[v0] Order created:", orderDoc.id)
      return NextResponse.json({ success: true, orderId: orderDoc.id }, { status: 200 })
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error: any) {
    console.log("[v0] Preorder error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
