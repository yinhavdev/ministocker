import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"
import type { Product } from "@/types/product"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const product: Partial<Product> = await request.json()
    const db = getDatabase()

    const stmt = db.prepare(`
      UPDATE products SET 
        name = ?, description = ?, category = ?, price = ?, quantity = ?, 
        sku = ?, supplier = ?, min_stock = ?, thumbnail = ?, images = ?, updated_at = ?
      WHERE id = ?
    `)

    const result = stmt.run(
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
      new Date().toISOString(),
      params.id,
    )

    if (result.changes === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating product:", error)
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const db = getDatabase()
    const stmt = db.prepare("DELETE FROM products WHERE id = ?")
    const result = stmt.run(params.id)

    if (result.changes === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting product:", error)
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 })
  }
}
