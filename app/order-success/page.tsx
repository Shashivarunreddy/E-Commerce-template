"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function OrderSuccessPage() {
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId")

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="text-5xl mb-4">✓</div>
          <CardTitle>Order Placed Successfully!</CardTitle>
          <CardDescription>Thank you for your purchase</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-muted p-4 rounded-md text-center">
            <p className="text-sm text-muted-foreground mb-1">Order ID</p>
            <p className="font-mono font-bold">{orderId}</p>
          </div>

          <p className="text-sm text-muted-foreground text-center">
            We've sent an order confirmation email. You can track your order from your account.
          </p>

          <div className="flex flex-col gap-2">
            <Link href="/account">
              <Button className="w-full">View Order</Button>
            </Link>
            <Link href="/products">
              <Button variant="outline" className="w-full bg-transparent">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
