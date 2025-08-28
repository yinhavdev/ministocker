"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import type { Product, Invoice } from "@/types/product"

interface ProductPerformanceProps {
  products: Product[]
  invoices: Invoice[]
}

export function ProductPerformance({ products, invoices }: ProductPerformanceProps) {
  // Calculate sales data for each product
  const productSales = invoices
    .filter((invoice) => invoice.status === "paid")
    .flatMap((invoice) => invoice.items)
    .reduce(
      (acc, item) => {
        if (!acc[item.productId]) {
          acc[item.productId] = {
            productId: item.productId,
            productName: item.productName,
            totalSold: 0,
            totalRevenue: 0,
          }
        }
        acc[item.productId].totalSold += item.quantity
        acc[item.productId].totalRevenue += item.total
        return acc
      },
      {} as Record<string, { productId: string; productName: string; totalSold: number; totalRevenue: number }>,
    )

  // Combine with product data
  const performanceData = products
    .map((product) => {
      const sales = productSales[product.id] || { totalSold: 0, totalRevenue: 0 }
      return {
        ...product,
        ...sales,
        turnoverRate: product.quantity > 0 ? (sales.totalSold / (product.quantity + sales.totalSold)) * 100 : 0,
      }
    })
    .sort((a, b) => b.totalRevenue - a.totalRevenue)

  const getPerformanceBadge = (turnoverRate: number) => {
    if (turnoverRate >= 70) return <Badge className="bg-green-100 text-green-800">High</Badge>
    if (turnoverRate >= 40) return <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>
    return <Badge className="bg-red-100 text-red-800">Low</Badge>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Product Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Units Sold</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Current Stock</TableHead>
                <TableHead>Performance</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {performanceData.slice(0, 10).map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell>{product.totalSold || 0}</TableCell>
                  <TableCell>${(product.totalRevenue || 0).toFixed(2)}</TableCell>
                  <TableCell>{product.quantity}</TableCell>
                  <TableCell>{getPerformanceBadge(product.turnoverRate)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
