import { sql } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const body = await request.json()
    const { quantity } = body

    if (quantity <= 0) {
      // Delete if quantity is 0 or less
      await sql`DELETE FROM "CartItem" WHERE id = ${id}`
      return NextResponse.json({ message: "Item removed from cart" }, { status: 200 })
    }

    const updated = await sql`
      UPDATE "CartItem" SET quantity = ${quantity} WHERE id = ${id}
      RETURNING *
    `

    return NextResponse.json(updated[0], { status: 200 })
  } catch (error) {
    console.error("Error updating cart:", error)
    return NextResponse.json({ error: "Failed to update cart" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    await sql`DELETE FROM "CartItem" WHERE id = ${id}`

    return NextResponse.json({ message: "Item removed from cart" }, { status: 200 })
  } catch (error) {
    console.error("Error deleting from cart:", error)
    return NextResponse.json({ error: "Failed to delete from cart" }, { status: 500 })
  }
}
