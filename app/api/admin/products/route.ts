import { sql } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function GET() {
  try {
    const products = await sql`SELECT * FROM "Product" ORDER BY "createdAt" DESC`
    return NextResponse.json(products, { status: 200 })
  } catch (error) {
    console.error("Error fetching products:", error)
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, price, stock, category } = body

    const product = await sql`
      INSERT INTO "Product" (id, name, description, price, stock, category)
      VALUES (${Math.random().toString(36).substr(2, 9)}, ${name}, ${description}, ${price}, ${stock}, ${category})
      RETURNING *
    `

    return NextResponse.json(product[0], { status: 201 })
  } catch (error) {
    console.error("Error creating product:", error)
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 })
  }
}
