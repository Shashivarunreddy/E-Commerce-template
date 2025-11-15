import { sql } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const body = await request.json()
    const { status } = body

    const updated = await sql`
      UPDATE "Order" SET status = ${status} WHERE id = ${id}
      RETURNING *
    `

    return NextResponse.json(updated[0], { status: 200 })
  } catch (error) {
    console.error("Error updating order:", error)
    return NextResponse.json({ error: "Failed to update order" }, { status: 500 })
  }
}
