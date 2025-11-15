"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

declare global {
  interface Window {
    Razorpay: any
  }
}

interface CartItem {
  id: string
  productId: string
  name: string
  price: number
  quantity: number
}

export default function CheckoutPage() {
  const router = useRouter()
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [razorpayKey, setRazorpayKey] = useState<string>("")

  // Form state
  const [shippingAddr, setShippingAddr] = useState("")
  const [billingAddr, setBillingAddr] = useState("")
  const [sameBilling, setSameBilling] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }

    setUser(JSON.parse(userData))
    fetchCart(JSON.parse(userData).id)
    loadRazorpay()
    fetchRazorpayKey()
  }, [router])

  const fetchRazorpayKey = async () => {
    try {
      const response = await fetch("/api/razorpay/init")
      const data = await response.json()
      setRazorpayKey(data.key)
    } catch (error) {
      console.error("Error fetching Razorpay key:", error)
    }
  }

  const loadRazorpay = () => {
    const script = document.createElement("script")
    script.src = "https://checkout.razorpay.com/v1/checkout.js"
    script.async = true
    document.body.appendChild(script)
  }

  const fetchCart = async (userId: string) => {
    try {
      const response = await fetch(`/api/cart?userId=${userId}`)
      const data = await response.json()
      setCartItems(data)
    } catch (error) {
      console.error("Error fetching cart:", error)
    } finally {
      setLoading(false)
    }
  }

  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!shippingAddr) {
      alert("Please enter shipping address")
      return
    }

    if (!sameBilling && !billingAddr) {
      alert("Please enter billing address")
      return
    }

    if (!razorpayKey) {
      alert("Payment system not ready. Please try again.")
      return
    }

    setProcessing(true)

    try {
      const options = {
        key: razorpayKey,
        amount: Math.round(totalAmount * 100),
        currency: "INR",
        name: "TechStore",
        description: "Purchase from TechStore",
        handler: async (response: any) => {
          try {
            const orderResponse = await fetch("/api/orders", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                userId: user.id,
                cartItems,
                totalAmount,
                shippingAddr,
                billingAddr: sameBilling ? shippingAddr : billingAddr,
                paymentId: response.razorpay_payment_id,
              }),
            })

            if (orderResponse.ok) {
              const data = await orderResponse.json()
              router.push(`/order-success?orderId=${data.orderId}`)
            }
          } catch (error) {
            console.error("Error creating order:", error)
            alert("Failed to process order")
          }
        },
        prefill: {
          email: user.email,
          contact: "",
        },
        theme: {
          color: "#3b82f6",
        },
      }

      const razorpay = new window.Razorpay(options)
      razorpay.open()
    } catch (error) {
      console.error("Checkout error:", error)
      alert("Failed to process payment")
    } finally {
      setProcessing(false)
    }
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card>
          <CardContent className="pt-6">
            <p className="text-muted-foreground text-center mb-4">Your cart is empty</p>
            <Link href="/products">
              <Button>Continue Shopping</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/">
            <h1 className="text-2xl font-bold text-primary hover:opacity-80">TechStore</h1>
          </Link>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Checkout</h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-muted-foreground">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-medium">₹{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>₹{totalAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping:</span>
                    <span>Free</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Total:</span>
                    <span>₹{totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Checkout Form */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Shipping Details</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCheckout} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Shipping Address</label>
                    <textarea
                      value={shippingAddr}
                      onChange={(e) => setShippingAddr(e.target.value)}
                      placeholder="Street, City, State, Postal Code"
                      className="w-full px-3 py-2 border border-border rounded-md bg-background"
                      rows={4}
                      required
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="sameBilling"
                      checked={sameBilling}
                      onChange={(e) => setSameBilling(e.target.checked)}
                      className="rounded border-border"
                    />
                    <label htmlFor="sameBilling" className="text-sm">
                      Billing address same as shipping
                    </label>
                  </div>

                  {!sameBilling && (
                    <div>
                      <label className="block text-sm font-medium mb-2">Billing Address</label>
                      <textarea
                        value={billingAddr}
                        onChange={(e) => setBillingAddr(e.target.value)}
                        placeholder="Street, City, State, Postal Code"
                        className="w-full px-3 py-2 border border-border rounded-md bg-background"
                        rows={4}
                        required={!sameBilling}
                      />
                    </div>
                  )}

                  <Button type="submit" className="w-full" size="lg" disabled={processing}>
                    {processing ? "Processing..." : "Pay with Razorpay"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
