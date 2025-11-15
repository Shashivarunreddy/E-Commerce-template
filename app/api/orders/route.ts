import { sql } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, cartItems, totalAmount, shippingAddr, billingAddr, paymentId } = body

    if (!userId || !cartItems || cartItems.length === 0) {
      return NextResponse.json({ error: "Invalid order data" }, { status: 400 })
    }

    const orderId = Math.random().toString(36).substr(2, 9)

    await sql`
      INSERT INTO "Order" (id, "userId", "totalAmount", "shippingAddr", "billingAddr", "paymentId", status)
      VALUES (${orderId}, ${userId}, ${totalAmount}, ${shippingAddr}, ${billingAddr}, ${paymentId}, 'paid')
    `

    // Insert order items
    for (const item of cartItems) {
      await sql`
        INSERT INTO "OrderItem" (id, "orderId", "productId", quantity, price)
        VALUES (${Math.random().toString(36).substr(2, 9)}, ${orderId}, ${item.productId}, ${item.quantity}, ${item.price})
      `

      // Update product stock
      await sql`
        UPDATE "Product" 
        SET stock = stock - ${item.quantity}
        WHERE id = ${item.productId}
      `

      // Remove from cart
      await sql`DELETE FROM "CartItem" WHERE "userId" = ${userId} AND "productId" = ${item.productId}`
    }

    return NextResponse.json({ orderId, message: "Order created successfully" }, { status: 201 })
  } catch (error) {
    console.error("Error creating order:", error)
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "User ID required" }, { status: 400 })
    }

    const orders = await sql`
      SELECT 
        o.id,
        o.status,
        o."totalAmount",
        o."createdAt",
        json_agg(json_build_object(
          'productId', oi."productId",
          'quantity', oi.quantity,
          'price', oi.price,
          'name', p.name
        )) as items
      FROM "Order" o
      JOIN "OrderItem" oi ON o.id = oi."orderId"
      JOIN "Product" p ON oi."productId" = p.id
      WHERE o."userId" = ${userId}
      GROUP BY o.id
      ORDER BY o."createdAt" DESC
    `

    return NextResponse.json(orders, { status: 200 })
  } catch (error) {
    console.error("Error fetching orders:", error)
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
  }
}
