export interface Product {
  id: string
  name: string
  description: string
  category: string
  price: number
  quantity: number
  sku: string
  supplier: string
  minStock: number
  thumbnail?: string
  images?: string[]
  createdAt: string
  updatedAt: string
}

export interface InvoiceItem {
  productId: string
  productName: string
  quantity: number
  price: number
  total: number
}

export interface Invoice {
  id: string
  invoiceNumber: string
  customerName: string
  customerEmail: string
  items: InvoiceItem[]
  subtotal: number
  tax: number
  total: number
  status: "draft" | "sent" | "paid" | "overdue"
  createdAt: string
  dueDate: string
}
