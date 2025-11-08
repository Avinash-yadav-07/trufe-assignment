import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-background via-background to-secondary/10 flex flex-col items-center justify-center px-4">
      <div className="max-w-2xl text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-balance">Premium Pre-Order Platform</h1>
          <p className="text-xl text-muted-foreground text-balance">
            Discover exclusive products and pre-order with confidence. Modern design, seamless experience.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link href="/catalog">
            <Button size="lg" className="w-full sm:w-auto">
              Browse Catalog
            </Button>
          </Link>
          <Link href="/register">
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
              Sign Up
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-8 text-sm">
          <div className="space-y-2">
            <div className="text-2xl font-bold text-primary">5K+</div>
            <p className="text-muted-foreground">Products</p>
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-primary">10K+</div>
            <p className="text-muted-foreground">Customers</p>
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-primary">98%</div>
            <p className="text-muted-foreground">Satisfaction</p>
          </div>
        </div>
      </div>
    </div>
  )
}
