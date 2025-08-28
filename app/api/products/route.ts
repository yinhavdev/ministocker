import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"
import type { Product } from "@/types/product"

export async function GET() {
  try {
    const db = getDatabase()
    const products = db
      .prepare(`
      SELECT 
        id, name, description, category, price, quantity, sku, supplier, 
        min_stock as minStock, thumbnail, images, created_at as createdAt, updated_at as updatedAt
      FROM products 
      ORDER BY created_at DESC
    `)
      .all() as Product[]

    // Parse images JSON
    const productsWithImages = products.map((product) => ({
      ...product,
      images: product.images ? JSON.parse(product.images as string) : [],
    }))

    return NextResponse.json(productsWithImages)
  } catch (error) {
    console.error("Error fetching products:", error)
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const product: Omit<Product, "id" | "createdAt" | "updatedAt"> = await request.json()
    const db = getDatabase()

    const id = crypto.randomUUID()
    const now = new Date().toISOString()

    const stmt = db.prepare(`
      INSERT INTO products (
        id, name, description, category, price, quantity, sku, supplier, 
        min_stock, thumbnail, images, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)

    stmt.run(
      id,
      product.name,
      product.description,
      product.category,
      product.price,
      product.quantity,
      product.sku,
      product.supplier,
      product.minStock,
      product.thumbnail,
      JSON.stringify(product.images || []),
      now,
      now,
    )

    const newProduct: Product = {
      ...product,
      id,
      createdAt: now,
      updatedAt: now,
    }

    return NextResponse.json(newProduct, { status: 201 })
  } catch (error) {
    console.error("Error creating product:", error)
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 })
  }
}
