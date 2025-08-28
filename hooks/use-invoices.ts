"use client"

import { useState, useEffect } from "react"
import type { Invoice } from "@/types/product"

export function useInvoices() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchInvoices()
  }, [])

  const fetchInvoices = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/invoices")
      if (response.ok) {
        const data = await response.json()
        setInvoices(data)
      } else {
        console.error("Failed to fetch invoices")
      }
    } catch (error) {
      console.error("Error loading invoices:", error)
    } finally {
      setLoading(false)
    }
  }

  const generateInvoiceNumber = () => {
    const lastInvoice = invoices.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0]

    if (!lastInvoice) return "INV-001"

    const lastNumber = Number.parseInt(lastInvoice.invoiceNumber.split("-")[1])
    return `INV-${String(lastNumber + 1).padStart(3, "0")}`
  }

  const addInvoice = async (invoiceData: Omit<Invoice, "id" | "invoiceNumber" | "createdAt">) => {
    try {
      const newInvoiceData: Omit<Invoice, "id"> = {
        ...invoiceData,
        invoiceNumber: generateInvoiceNumber(),
        createdAt: new Date().toISOString(),
      }

      const response = await fetch("/api/invoices", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newInvoiceData),
      })

      if (response.ok) {
        const newInvoice = await response.json()
        setInvoices((prev) => [...prev, newInvoice])
        return newInvoice
      } else {
        throw new Error("Failed to add invoice")
      }
    } catch (error) {
      console.error("Error adding invoice:", error)
      throw error
    }
  }

  const updateInvoice = async (id: string, updates: Partial<Invoice>) => {
    try {
      const response = await fetch(`/api/invoices/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updates),
      })

      if (response.ok) {
        setInvoices((prev) => prev.map((invoice) => (invoice.id === id ? { ...invoice, ...updates } : invoice)))
      } else {
        throw new Error("Failed to update invoice")
      }
    } catch (error) {
      console.error("Error updating invoice:", error)
      throw error
    }
  }

  const deleteInvoice = async (id: string) => {
    try {
      const response = await fetch(`/api/invoices/${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setInvoices((prev) => prev.filter((invoice) => invoice.id !== id))
      } else {
        throw new Error("Failed to delete invoice")
      }
    } catch (error) {
      console.error("Error deleting invoice:", error)
      throw error
    }
  }

  const getInvoice = (id: string) => {
    return invoices.find((invoice) => invoice.id === id)
  }

  const getInvoicesByStatus = (status: Invoice["status"]) => {
    return invoices.filter((invoice) => invoice.status === status)
  }

  const searchInvoices = (query: string) => {
    const lowercaseQuery = query.toLowerCase()
    return invoices.filter(
      (invoice) =>
        invoice.invoiceNumber.toLowerCase().includes(lowercaseQuery) ||
        invoice.customerName.toLowerCase().includes(lowercaseQuery) ||
        invoice.customerEmail.toLowerCase().includes(lowercaseQuery),
    )
  }

  const getTotalRevenue = () => {
    return invoices.filter((invoice) => invoice.status === "paid").reduce((sum, invoice) => sum + invoice.total, 0)
  }

  const getOverdueInvoices = () => {
    const now = new Date()
    return invoices.filter((invoice) => invoice.status !== "paid" && new Date(invoice.dueDate) < now)
  }

  const refreshInvoices = () => {
    fetchInvoices()
  }

  return {
    invoices,
    loading,
    addInvoice,
    updateInvoice,
    deleteInvoice,
    getInvoice,
    getInvoicesByStatus,
    searchInvoices,
    getTotalRevenue,
    getOverdueInvoices,
    generateInvoiceNumber,
    refreshInvoices,
  }
}
