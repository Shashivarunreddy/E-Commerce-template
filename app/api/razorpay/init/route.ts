import { NextResponse } from "next/server"

export async function GET() {
  try {
    const key = process.env.RAZORPAY_PUBLIC_KEY

    if (!key) {
      return NextResponse.json({ error: "Razorpay key not configured" }, { status: 500 })
    }

    return NextResponse.json({ key }, { status: 200 })
  } catch (error) {
    console.error("Error fetching Razorpay key:", error)
    return NextResponse.json({ error: "Failed to initialize payment" }, { status: 500 })
  }
}
