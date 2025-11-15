"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-background to-muted">
      {/* Header Navigation */}
      <header className="border-b border-border bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">TechStore</h1>
          <nav className="flex gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/signup">
              <Button>Sign Up</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Welcome to TechStore</h2>
          <p className="text-lg text-muted-foreground mb-8">Discover amazing tech products at unbeatable prices</p>
          <Link href="/products">
            <Button size="lg">Browse Products</Button>
          </Link>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <Card>
            <CardHeader>
              <CardTitle>Fast Shipping</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Get your products delivered within 2-3 business days</CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Secure Checkout</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Multiple payment options including Razorpay with buyer protection</CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>24/7 Support</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>Our support team is always ready to help with any questions</CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
