import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"
import type { Invoice } from "@/types/product"

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const updates: Partial<Invoice> = await request.json()
    const db = getDatabase()

    const stmt = db.prepare(`
      UPDATE invoices SET 
        customer_name = ?, customer_email = ?, subtotal = ?, tax = ?, 
        total = ?, status = ?, due_date = ?
      WHERE id = ?
    `)

    const result = stmt.run(
      updates.customerName,
      updates.customerEmail,
      updates.subtotal,
      updates.tax,
      updates.total,
      updates.status,
      updates.dueDate,
      params.id,
    )

    if (result.changes === 0) {
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating invoice:", error)
    return NextResponse.json({ error: "Failed to update invoice" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const db = getDatabase()
    const stmt = db.prepare("DELETE FROM invoices WHERE id = ?")
    const result = stmt.run(params.id)

    if (result.changes === 0) {
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error deleting invoice:", error)
    return NextResponse.json({ error: "Failed to delete invoice" }, { status: 500 })
  }
}
