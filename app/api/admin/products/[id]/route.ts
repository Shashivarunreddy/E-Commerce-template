import { sql } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const body = await request.json()
    const { name, description, price, stock, category } = body

    const updated = await sql`
      UPDATE "Product" 
      SET name = ${name}, description = ${description}, price = ${price}, stock = ${stock}, category = ${category}
      WHERE id = ${id}
      RETURNING *
    `

    return NextResponse.json(updated[0], { status: 200 })
  } catch (error) {
    console.error("Error updating product:", error)
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    await sql`DELETE FROM "Product" WHERE id = ${id}`

    return NextResponse.json({ message: "Product deleted" }, { status: 200 })
  } catch (error) {
    console.error("Error deleting product:", error)
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 })
  }
}
