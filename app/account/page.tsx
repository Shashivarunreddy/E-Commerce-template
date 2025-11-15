"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Order {
  id: string
  status: string
  totalAmount: number
  createdAt: string
  items: any[]
}

export default function AccountPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }

    setUser(JSON.parse(userData))
    fetchOrders(JSON.parse(userData).id)
  }, [router])

  const fetchOrders = async (userId: string) => {
    try {
      const response = await fetch(`/api/orders?userId=${userId}`)
      const data = await response.json()
      setOrders(data)
    } catch (error) {
      console.error("Error fetching orders:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/">
            <h1 className="text-2xl font-bold text-primary hover:opacity-80">TechStore</h1>
          </Link>
          <nav className="flex gap-4">
            <Link href="/products">
              <Button variant="outline">Browse Products</Button>
            </Link>
            <Button
              variant="ghost"
              onClick={() => {
                localStorage.removeItem("user")
                router.push("/login")
              }}
            >
              Logout
            </Button>
          </nav>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* User Info */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Name</p>
              <p className="text-lg font-medium">{user?.name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="text-lg font-medium">{user?.email}</p>
            </div>
            {user?.role === "admin" && (
              <Link href="/admin">
                <Button className="mt-4">Go to Admin Dashboard</Button>
              </Link>
            )}
          </CardContent>
        </Card>

        {/* Orders */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Order History</h2>
          {orders.length === 0 ? (
            <Card>
              <CardContent className="pt-6">
                <p className="text-muted-foreground text-center mb-4">No orders yet</p>
                <div className="text-center">
                  <Link href="/products">
                    <Button>Start Shopping</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <Card key={order.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-base">Order {order.id}</CardTitle>
                        <CardDescription>{new Date(order.createdAt).toLocaleDateString()}</CardDescription>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">₹{order.totalAmount.toFixed(2)}</p>
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${
                            order.status === "delivered"
                              ? "bg-green-100 text-green-800"
                              : order.status === "shipped"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {order.items?.map((item: any, idx: number) => (
                        <p key={idx} className="text-sm text-muted-foreground">
                          {item.name} × {item.quantity}
                        </p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
