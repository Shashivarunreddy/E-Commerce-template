import { sql } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // Daily revenue for the last 30 days
    const dailyRevenue = await sql`
      SELECT 
        DATE(o."createdAt") as date,
        COUNT(*) as orders,
        SUM(o."totalAmount") as revenue
      FROM "Order" o
      WHERE o."createdAt" >= NOW() - INTERVAL '30 days'
      GROUP BY DATE(o."createdAt")
      ORDER BY date DESC
    `

    // Top products
    const topProducts = await sql`
      SELECT 
        p.name,
        SUM(oi.quantity) as totalSold,
        SUM(oi.quantity * oi.price) as revenue
      FROM "OrderItem" oi
      JOIN "Product" p ON oi."productId" = p.id
      GROUP BY p.id, p.name
      ORDER BY totalSold DESC
      LIMIT 10
    `

    // Order status distribution
    const orderStatus = await sql`
      SELECT 
        status,
        COUNT(*) as count
      FROM "Order"
      GROUP BY status
    `

    return NextResponse.json(
      {
        dailyRevenue,
        topProducts,
        orderStatus,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Error fetching analytics:", error)
    return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 })
  }
}
