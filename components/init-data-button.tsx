"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

export function InitDataButton() {
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const initializeData = async () => {
    setLoading(true)

    try {
      const response = await fetch("/api/init-data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer dev-secret`,
        },
      })

      const data = await response.json()

      if (response.ok) {
        toast({
          title: "Success",
          description: "Mock products initialized! Refresh the page to see them.",
        })
        // Refresh to show new products
        setTimeout(() => window.location.reload(), 1500)
      } else {
        toast({
          title: "Error",
          description: data.error || "Failed to initialize data",
          variant: "destructive",
        })
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Error initializing data",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button onClick={initializeData} disabled={loading} variant="outline" size="sm">
      {loading ? "Initializing..." : "Load Mock Products"}
    </Button>
  )
}
