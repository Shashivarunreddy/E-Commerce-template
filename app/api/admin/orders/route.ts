import { sql } from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const orders = await sql`
      SELECT 
        o.id,
        o."userId",
        o.status,
        o."totalAmount",
        o."createdAt",
        u.email,
        u.name,
        json_agg(json_build_object(
          'productId', oi."productId",
          'quantity', oi.quantity,
          'price', oi.price,
          'name', p.name
        )) as items
      FROM "Order" o
      JOIN "User" u ON o."userId" = u.id
      JOIN "OrderItem" oi ON o.id = oi."orderId"
      JOIN "Product" p ON oi."productId" = p.id
      GROUP BY o.id, u.id, u.email, u.name
      ORDER BY o."createdAt" DESC
    `

    return NextResponse.json(orders, { status: 200 })
  } catch (error) {
    console.error("Error fetching orders:", error)
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 })
  }
}
