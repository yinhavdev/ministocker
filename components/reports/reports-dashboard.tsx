"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SalesChart } from "./sales-chart"
import { InventoryChart } from "./inventory-chart"
import { ProductPerformance } from "./product-performance"
import { InvoiceAnalytics } from "./invoice-analytics"
import type { Product, Invoice } from "@/types/product"
import { TrendingUp, Package, FileText, BarChart3 } from "lucide-react"

interface ReportsDashboardProps {
  products: Product[]
  invoices: Invoice[]
}

export function ReportsDashboard({ products, invoices }: ReportsDashboardProps) {
  // Calculate summary metrics
  const totalProducts = products.length
  const totalInventoryValue = products.reduce((sum, product) => sum + product.price * product.quantity, 0)
  const totalRevenue = invoices.filter((inv) => inv.status === "paid").reduce((sum, inv) => sum + inv.total, 0)
  const totalInvoices = invoices.length

  const lowStockProducts = products.filter((product) => product.quantity <= product.minStock).length
  const overdueInvoices = invoices.filter((inv) => {
    return inv.status !== "paid" && new Date(inv.dueDate) < new Date()
  }).length

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">
              From {invoices.filter((inv) => inv.status === "paid").length} paid invoices
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inventory Value</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalInventoryValue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">{totalProducts} products in stock</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Invoices</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalInvoices}</div>
            <p className="text-xs text-muted-foreground">{overdueInvoices} overdue</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stock Alerts</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{lowStockProducts}</div>
            <p className="text-xs text-muted-foreground">Products need restocking</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Reports */}
      <Tabs defaultValue="sales" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="sales">Sales</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="invoices">Invoices</TabsTrigger>
        </TabsList>

        <TabsContent value="sales" className="space-y-6">
          <SalesChart invoices={invoices} />
        </TabsContent>

        <TabsContent value="inventory" className="space-y-6">
          <InventoryChart products={products} />
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <ProductPerformance products={products} invoices={invoices} />
        </TabsContent>

        <TabsContent value="invoices" className="space-y-6">
          <InvoiceAnalytics invoices={invoices} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
