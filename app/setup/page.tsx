"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { InitDataButton } from "@/components/init-data-button"

export default function SetupPage() {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  return (
    <div className="min-h-screen px-4 py-12 bg-linear-to-br from-background to-secondary/5">
      <div className="max-w-md mx-auto">
        <Card className="p-8 space-y-6">
          <div className="space-y-2 text-center">
            <h1 className="text-3xl font-bold">Setup Trufe</h1>
            <p className="text-muted-foreground">Initialize the database with mock products</p>
          </div>

          {message && (
            <Alert className={message.type === "success" ? "bg-green-50" : "bg-red-50"}>
              <AlertTitle className={message.type === "success" ? "text-green-800" : "text-red-800"}>
                {message.type === "success" ? "Success" : "Error"}
              </AlertTitle>
              <AlertDescription className={message.type === "success" ? "text-green-800" : "text-red-800"}>
                {message.text}
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-3 text-sm text-muted-foreground">
            <div className="flex items-start gap-2">
              <span className="text-primary font-bold">1.</span>
              <p>Click the button below to create the products collection and add 6 mock products with images</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-primary font-bold">2.</span>
              <p>This will populate your Firestore database with sample tech products</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-primary font-bold">3.</span>
              <p>After initialization, you can browse the catalog and place orders</p>
            </div>
          </div>

          <InitDataButton />

          <div className="pt-4 border-t text-xs text-muted-foreground space-y-2">
            <p>After clicking, products will be available at:</p>
            <code className="block bg-muted p-2 rounded text-xs break-all">Firestore → products collection</code>
          </div>
        </Card>
      </div>
    </div>
  )
}
