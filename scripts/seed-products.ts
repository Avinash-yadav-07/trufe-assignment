import { initializeApp } from "firebase/app"
import { getFirestore, collection, addDoc } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyBoATch0UUUnaGcZxbcw7zXu_v6FZu87Hw",
  authDomain: "trufe-assignment.firebaseapp.com",
  projectId: "trufe-assignment",
  storageBucket: "trufe-assignment.firebasestorage.app",
  messagingSenderId: "954317835127",
  appId: "1:954317835127:web:8dd8218c5fea43c2d2af72",
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

const products = [
  {
    name: "Wireless Earbuds",
    price: 1299,
    description: "Premium noise-cancelling wireless earbuds with 30-hour battery life",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
  },
  {
    name: "Smartwatch Pro",
    price: 3999,
    description: "Advanced fitness and heart rate tracking with AMOLED display",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
  },
  {
    name: "Bluetooth Speaker",
    price: 2499,
    description: "Portable high-bass speaker with 360° sound and waterproof design",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop",
  },
  {
    name: "Gaming Mouse",
    price: 999,
    description: "RGB optical mouse with 16000 DPI and programmable buttons",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop",
  },
  {
    name: "Mechanical Keyboard",
    price: 2999,
    description: "RGB backlit mechanical keyboard with cherry MX switches",
    image: "https://images.unsplash.com/photo-1587829191301-51331fcc6c3f?w=400&h=400&fit=crop",
  },
]

async function seedProducts() {
  try {
    const colRef = collection(db, "products")
    for (const product of products) {
      await addDoc(colRef, product)
      console.log(`✅ Added: ${product.name}`)
    }
    console.log("✅ All products seeded successfully!")
    process.exit(0)
  } catch (error) {
    console.error("❌ Error seeding products:", error)
    process.exit(1)
  }
}

seedProducts()
