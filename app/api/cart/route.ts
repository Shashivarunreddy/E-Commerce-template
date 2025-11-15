import { sql } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "User ID required" }, { status: 400 })
    }

    const cartItems = await sql`
      SELECT 
        ci.id,
        ci.quantity,
        p.id as "productId",
        p.name,
        p.price,
        p.stock
      FROM "CartItem" ci
      JOIN "Product" p ON ci."productId" = p.id
      WHERE ci."userId" = ${userId}
      ORDER BY ci."createdAt" DESC
    `

    return NextResponse.json(cartItems, { status: 200 })
  } catch (error) {
    console.error("Error fetching cart:", error)
    return NextResponse.json({ error: "Failed to fetch cart" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, productId, quantity } = body

    if (!userId || !productId || !quantity) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const cartItem = await sql`
      INSERT INTO "CartItem" (id, "userId", "productId", quantity)
      VALUES (${Math.random().toString(36).substr(2, 9)}, ${userId}, ${productId}, ${quantity})
      ON CONFLICT ("userId", "productId") 
      DO UPDATE SET quantity = quantity + ${quantity}
      RETURNING *
    `

    return NextResponse.json(cartItem[0], { status: 201 })
  } catch (error) {
    console.error("Error adding to cart:", error)
    return NextResponse.json({ error: "Failed to add to cart" }, { status: 500 })
  }
}
