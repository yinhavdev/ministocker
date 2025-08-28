import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"
import type { Invoice } from "@/types/product"

export async function GET() {
  try {
    const db = getDatabase()

    // Get invoices
    const invoices = db
      .prepare(`
      SELECT 
        id, invoice_number as invoiceNumber, customer_name as customerName, 
        customer_email as customerEmail, subtotal, tax, total, status,
        created_at as createdAt, due_date as dueDate
      FROM invoices 
      ORDER BY created_at DESC
    `)
      .all()

    // Get invoice items for each invoice
    const invoicesWithItems = invoices.map((invoice) => {
      const items = db
        .prepare(`
        SELECT 
          product_id as productId, product_name as productName, 
          quantity, price, total
        FROM invoice_items 
        WHERE invoice_id = ?
      `)
        .all(invoice.id)

      return {
        ...invoice,
        items,
      }
    }) as Invoice[]

    return NextResponse.json(invoicesWithItems)
  } catch (error) {
    console.error("Error fetching invoices:", error)
    return NextResponse.json({ error: "Failed to fetch invoices" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const invoice: Omit<Invoice, "id"> = await request.json()
    const db = getDatabase()

    const id = crypto.randomUUID()

    // Start transaction
    const insertInvoice = db.prepare(`
      INSERT INTO invoices (
        id, invoice_number, customer_name, customer_email, 
        subtotal, tax, total, status, created_at, due_date
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)

    const insertItem = db.prepare(`
      INSERT INTO invoice_items (
        invoice_id, product_id, product_name, quantity, price, total
      ) VALUES (?, ?, ?, ?, ?, ?)
    `)

    const updateProductStock = db.prepare(`
      UPDATE products SET quantity = quantity - ? WHERE id = ?
    `)

    const transaction = db.transaction(() => {
      // Insert invoice
      insertInvoice.run(
        id,
        invoice.invoiceNumber,
        invoice.customerName,
        invoice.customerEmail,
        invoice.subtotal,
        invoice.tax,
        invoice.total,
        invoice.status,
        invoice.createdAt,
        invoice.dueDate,
      )

      // Insert items and update stock
      for (const item of invoice.items) {
        insertItem.run(id, item.productId, item.productName, item.quantity, item.price, item.total)
        updateProductStock.run(item.quantity, item.productId)
      }
    })

    transaction()

    const newInvoice: Invoice = {
      ...invoice,
      id,
    }

    return NextResponse.json(newInvoice, { status: 201 })
  } catch (error) {
    console.error("Error creating invoice:", error)
    return NextResponse.json({ error: "Failed to create invoice" }, { status: 500 })
  }
}
