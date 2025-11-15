import { sql } from "@/lib/db"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const search = searchParams.get("search") || ""
    const category = searchParams.get("category") || ""
    const minPrice = Number.parseFloat(searchParams.get("minPrice") || "0")
    const maxPrice = Number.parseFloat(searchParams.get("maxPrice") || "999999")

    let products

    if (search && category) {
      products = await sql`
        SELECT * FROM "Product"
        WHERE (name ILIKE ${'%' + search + '%'} OR description ILIKE ${'%' + search + '%'})
        AND category = ${category}
        AND price >= ${minPrice}
        AND price <= ${maxPrice}
        ORDER BY "createdAt" DESC
      `
    } else if (search) {
      products = await sql`
        SELECT * FROM "Product"
        WHERE (name ILIKE ${'%' + search + '%'} OR description ILIKE ${'%' + search + '%'})
        AND price >= ${minPrice}
        AND price <= ${maxPrice}
        ORDER BY "createdAt" DESC
      `
    } else if (category) {
      products = await sql`
        SELECT * FROM "Product"
        WHERE category = ${category}
        AND price >= ${minPrice}
        AND price <= ${maxPrice}
        ORDER BY "createdAt" DESC
      `
    } else {
      products = await sql`
        SELECT * FROM "Product"
        WHERE price >= ${minPrice}
        AND price <= ${maxPrice}
        ORDER BY "createdAt" DESC
      `
    }

    const productArray = Array.isArray(products) ? products : []
    return NextResponse.json(productArray, { status: 200 })
  } catch (error) {
    console.error("Error fetching products:", error)
    return NextResponse.json([], { status: 200 })
  }
}
