"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { auth } from "@/lib/firebase-config"
import { signOut } from "firebase/auth"
import { ThemeToggle } from "./theme-toggle"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import clsx from "clsx"

export function Navbar() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const handleLogout = async () => {
    await signOut(auth)
    setMobileMenuOpen(false)
    router.push("/login")
  }

  
  const isActive = (path: string) => pathname === path

  const handleClick = (path: string) => {
    setMobileMenuOpen(false)
    router.push(path)
  }

  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <img
              src="https://www.trufe.com/assets/img/logo.png"
              alt="Trufe Logo"
              className="h-8 w-auto transition-transform duration-200 group-hover:scale-110"
            />
          </Link>

          
          <div className="hidden md:flex gap-6 items-center">
            {user ? (
              <>
                <button
                  onClick={() => handleClick("/catalog")}
                  className={clsx(
                    "px-3 py-2 rounded-lg transition-all duration-200 hover:scale-105 hover:bg-primary/10 active:scale-95",
                    isActive("/catalog") && "bg-primary/20 text-primary font-semibold shadow-sm"
                  )}
                >
                  Catalog
                </button>
                <button
                  onClick={() => handleClick("/my-orders")}
                  className={clsx(
                    "px-3 py-2 rounded-lg transition-all duration-200 hover:scale-105 hover:bg-primary/10 active:scale-95",
                    isActive("/my-orders") && "bg-primary/20 text-primary font-semibold shadow-sm"
                  )}
                >
                  My Orders
                </button>
                <span className="text-sm text-muted-foreground">{user.email}</span>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleClick("/login")}
                  className={clsx(
                    "px-3 py-2 rounded-lg transition-all duration-200 hover:scale-105 hover:bg-primary/10 active:scale-95",
                    isActive("/login") && "bg-primary/20 text-primary font-semibold shadow-sm"
                  )}
                >
                  Login
                </button>
                <button
                  onClick={() => handleClick("/register")}
                  className={clsx(
                    "px-3 py-2 rounded-lg transition-all duration-200 hover:scale-105 hover:bg-primary/10 active:scale-95",
                    isActive("/register") && "bg-primary/20 text-primary font-semibold shadow-sm"
                  )}
                >
                  Sign Up
                </button>
              </>
            )}
            <ThemeToggle />
            {user && (
              <Button onClick={handleLogout} variant="outline" size="sm" className="ml-2">
                Logout
              </Button>
            )}
          </div>

          
          <div className="md:hidden flex gap-2 items-center">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-0 h-auto transition-transform duration-200 active:scale-90"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2 border-t border-border pt-4 animate-fadeIn">
            {user ? (
              <>
                <button
                  onClick={() => handleClick("/catalog")}
                  className={clsx(
                    "block w-full text-left px-3 py-2 rounded-lg transition-all duration-200 hover:bg-primary/10 active:scale-95",
                    isActive("/catalog") && "bg-primary/20 text-primary font-semibold shadow-sm"
                  )}
                >
                  Catalog
                </button>
                <button
                  onClick={() => handleClick("/my-orders")}
                  className={clsx(
                    "block w-full text-left px-3 py-2 rounded-lg transition-all duration-200 hover:bg-primary/10 active:scale-95",
                    isActive("/my-orders") && "bg-primary/20 text-primary font-semibold shadow-sm"
                  )}
                >
                  My Orders
                </button>
                <div className="px-3 py-2 text-sm text-muted-foreground">{user.email}</div>
                <Button
                  onClick={handleLogout}
                  variant="outline"
                  size="sm"
                  className="w-full bg-transparent active:scale-95 transition-transform duration-200"
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleClick("/login")}
                  className={clsx(
                    "block w-full text-left px-3 py-2 rounded-lg transition-all duration-200 hover:bg-primary/10 active:scale-95",
                    isActive("/login") && "bg-primary/20 text-primary font-semibold shadow-sm"
                  )}
                >
                  Login
                </button>
                <button
                  onClick={() => handleClick("/register")}
                  className={clsx(
                    "block w-full text-left px-3 py-2 rounded-lg transition-all duration-200 hover:bg-primary/10 active:scale-95",
                    isActive("/register") && "bg-primary/20 text-primary font-semibold shadow-sm"
                  )}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
