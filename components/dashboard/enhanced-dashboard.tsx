"use client"

import { useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import {
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts"
import type { Product, Invoice } from "@/types/product"
import { Package, AlertTriangle, DollarSign, TrendingUp, FileText, ShoppingCart, Calendar } from "lucide-react"
import { useIsMobile } from "@/components/ui/use-mobile"

interface EnhancedDashboardProps {
  products: Product[]
  invoices: Invoice[]
  getLowStockProducts: () => Product[]
  getTotalRevenue: () => number
  getOverdueInvoices: () => Invoice[]
}

export function EnhancedDashboard({
  products,
  invoices,
  getLowStockProducts,
  getTotalRevenue,
  getOverdueInvoices,
}: EnhancedDashboardProps) {
  const isMobile = useIsMobile()

  // Calculate comprehensive stats
  const stats = useMemo(() => {
    const totalProducts = products.length
    const totalValue = products.reduce((sum, product) => sum + product.price * product.quantity, 0)
    const lowStockCount = getLowStockProducts().length
    const outOfStockCount = products.filter((p) => p.quantity === 0).length
    const totalRevenue = getTotalRevenue()
    const overdueInvoices = getOverdueInvoices().length
    const totalInvoices = invoices.length
    const paidInvoices = invoices.filter((inv) => inv.status === "paid").length
    const pendingInvoices = invoices.filter((inv) => inv.status === "pending").length

    return {
      totalProducts,
      totalValue,
      lowStockCount,
      outOfStockCount,
      totalRevenue,
      overdueInvoices,
      totalInvoices,
      paidInvoices,
      pendingInvoices,
    }
  }, [products, invoices, getLowStockProducts, getTotalRevenue, getOverdueInvoices])

  // Sales trend data (last 7 days)
  const salesTrendData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - (6 - i))
      return date.toISOString().split("T")[0]
    })

    return last7Days.map((date) => {
      const dayInvoices = invoices.filter((inv) => {
        if (!inv.createdAt) return false
        const invDate = inv.createdAt instanceof Date ? inv.createdAt : new Date(inv.createdAt)
        return invDate.toISOString().split("T")[0] === date
      })
      const revenue = dayInvoices.reduce((sum, inv) => sum + inv.total, 0)
      const orders = dayInvoices.length

      return {
        date: new Date(date).toLocaleDateString("en-US", { weekday: "short" }),
        revenue,
        orders,
      }
    })
  }, [invoices])

  // Category distribution
  const categoryData = useMemo(() => {
    const categories = products.reduce(
      (acc, product) => {
        acc[product.category] = (acc[product.category] || 0) + product.quantity
        return acc
      },
      {} as Record<string, number>,
    )

    return Object.entries(categories).map(([category, quantity]) => ({
      category,
      quantity,
      value: products.filter((p) => p.category === category).reduce((sum, p) => sum + p.price * p.quantity, 0),
    }))
  }, [products])

  // Top selling products
  const topProducts = useMemo(() => {
    const productSales = products
      .map((product) => {
        const soldQuantity = invoices
          .flatMap((inv) => inv.items)
          .filter((item) => item.productId === product.id)
          .reduce((sum, item) => sum + item.quantity, 0)

        return {
          ...product,
          soldQuantity,
          revenue: soldQuantity * product.price,
        }
      })
      .sort((a, b) => b.soldQuantity - a.soldQuantity)
      .slice(0, isMobile ? 3 : 5)

    return productSales
  }, [products, invoices, isMobile])

  // Monthly revenue trend
  const monthlyRevenueData = useMemo(() => {
    const last6Months = Array.from({ length: 6 }, (_, i) => {
      const date = new Date()
      date.setMonth(date.getMonth() - (5 - i))
      return {
        month: date.toLocaleDateString("en-US", { month: "short" }),
        year: date.getFullYear(),
        key: `${date.getFullYear()}-${date.getMonth()}`,
      }
    })

    return last6Months.map(({ month, year, key }) => {
      const monthRevenue = invoices
        .filter((inv) => {
          if (!inv.createdAt) return false
          const invDate = inv.createdAt instanceof Date ? inv.createdAt : new Date(inv.createdAt)
          return `${invDate.getFullYear()}-${invDate.getMonth()}` === key
        })
        .reduce((sum, inv) => sum + inv.total, 0)

      return {
        month,
        revenue: monthRevenue,
      }
    })
  }, [invoices])

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"]

  return (
    <div className={`space-y-${isMobile ? "6" : "8"}`}>
      <div className={`grid ${isMobile ? "grid-cols-1 gap-4" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"}`}>
        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className={`flex flex-row items-center justify-between space-y-0 ${isMobile ? "pb-2" : "pb-3"}`}>
            <CardTitle className={`${isMobile ? "text-sm" : "text-sm"} font-medium text-muted-foreground`}>
              Total Products
            </CardTitle>
            <div className={`${isMobile ? "p-1.5" : "p-2"} bg-blue-100 dark:bg-blue-900/20 rounded-lg`}>
              <Package className={`${isMobile ? "h-4 w-4" : "h-5 w-5"} text-blue-600 dark:text-blue-400`} />
            </div>
          </CardHeader>
          <CardContent className={isMobile ? "pb-3" : "pb-4"}>
            <div className={`${isMobile ? "text-2xl" : "text-3xl"} font-bold text-foreground mb-2`}>
              {stats.totalProducts}
            </div>
            <div className="flex flex-wrap gap-1">
              <Badge variant={stats.lowStockCount > 0 ? "destructive" : "secondary"} className="text-xs">
                {stats.lowStockCount} Low Stock
              </Badge>
              <Badge variant={stats.outOfStockCount > 0 ? "destructive" : "secondary"} className="text-xs">
                {stats.outOfStockCount} Out of Stock
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className={`flex flex-row items-center justify-between space-y-0 ${isMobile ? "pb-2" : "pb-3"}`}>
            <CardTitle className={`${isMobile ? "text-sm" : "text-sm"} font-medium text-muted-foreground`}>
              Inventory Value
            </CardTitle>
            <div className={`${isMobile ? "p-1.5" : "p-2"} bg-green-100 dark:bg-green-900/20 rounded-lg`}>
              <DollarSign className={`${isMobile ? "h-4 w-4" : "h-5 w-5"} text-green-600 dark:text-green-400`} />
            </div>
          </CardHeader>
          <CardContent className={isMobile ? "pb-3" : "pb-4"}>
            <div className={`${isMobile ? "text-2xl" : "text-3xl"} font-bold text-foreground mb-2`}>
              ${stats.totalValue.toFixed(2)}
            </div>
            <p className={`${isMobile ? "text-xs" : "text-sm"} text-muted-foreground`}>
              Avg: ${(stats.totalValue / Math.max(stats.totalProducts, 1)).toFixed(2)}
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className={`flex flex-row items-center justify-between space-y-0 ${isMobile ? "pb-2" : "pb-3"}`}>
            <CardTitle className={`${isMobile ? "text-sm" : "text-sm"} font-medium text-muted-foreground`}>
              Total Revenue
            </CardTitle>
            <div className={`${isMobile ? "p-1.5" : "p-2"} bg-purple-100 dark:bg-purple-900/20 rounded-lg`}>
              <TrendingUp className={`${isMobile ? "h-4 w-4" : "h-5 w-5"} text-purple-600 dark:text-purple-400`} />
            </div>
          </CardHeader>
          <CardContent className={isMobile ? "pb-3" : "pb-4"}>
            <div className={`${isMobile ? "text-2xl" : "text-3xl"} font-bold text-foreground mb-2`}>
              ${stats.totalRevenue.toFixed(2)}
            </div>
            <p className={`${isMobile ? "text-xs" : "text-sm"} text-muted-foreground`}>
              {stats.paidInvoices} paid invoices
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className={`flex flex-row items-center justify-between space-y-0 ${isMobile ? "pb-2" : "pb-3"}`}>
            <CardTitle className={`${isMobile ? "text-sm" : "text-sm"} font-medium text-muted-foreground`}>
              Invoice Status
            </CardTitle>
            <div className={`${isMobile ? "p-1.5" : "p-2"} bg-orange-100 dark:bg-orange-900/20 rounded-lg`}>
              <FileText className={`${isMobile ? "h-4 w-4" : "h-5 w-5"} text-orange-600 dark:text-orange-400`} />
            </div>
          </CardHeader>
          <CardContent className={isMobile ? "pb-3" : "pb-4"}>
            <div className={`${isMobile ? "text-2xl" : "text-3xl"} font-bold text-foreground mb-2`}>
              {stats.totalInvoices}
            </div>
            <div className="flex flex-wrap gap-1">
              <Badge variant="default" className="text-xs">
                {stats.paidInvoices} Paid
              </Badge>
              <Badge variant="secondary" className="text-xs">
                {stats.pendingInvoices} Pending
              </Badge>
              {stats.overdueInvoices > 0 && (
                <Badge variant="destructive" className="text-xs">
                  {stats.overdueInvoices} Overdue
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className={`grid ${isMobile ? "grid-cols-1 gap-6" : "grid-cols-1 lg:grid-cols-2 gap-8"}`}>
        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className={isMobile ? "pb-3" : "pb-4"}>
            <CardTitle className={`flex items-center gap-2 ${isMobile ? "text-base" : "text-lg"}`}>
              <div className={`${isMobile ? "p-1" : "p-1.5"} bg-blue-100 dark:bg-blue-900/20 rounded-md`}>
                <TrendingUp className={`${isMobile ? "h-3 w-3" : "h-4 w-4"} text-blue-600 dark:text-blue-400`} />
              </div>
              Sales Trend (Last 7 Days)
            </CardTitle>
          </CardHeader>
          <CardContent className={isMobile ? "pb-4" : "pb-6"}>
            <ChartContainer
              config={{
                revenue: { label: "Revenue", color: "hsl(var(--chart-1))" },
                orders: { label: "Orders", color: "hsl(var(--chart-2))" },
              }}
              className={isMobile ? "h-[250px]" : "h-[350px]"}
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesTrendData} margin={{ top: 10, right: 10, left: 10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted-foreground))" opacity={0.3} />
                  <XAxis dataKey="date" tick={{ fontSize: isMobile ? 10 : 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: isMobile ? 10 : 12 }} stroke="hsl(var(--muted-foreground))" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--color-revenue)"
                    fill="var(--color-revenue)"
                    fillOpacity={0.2}
                    strokeWidth={isMobile ? 2 : 3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className={isMobile ? "pb-3" : "pb-4"}>
            <CardTitle className={`flex items-center gap-2 ${isMobile ? "text-base" : "text-lg"}`}>
              <div className={`${isMobile ? "p-1" : "p-1.5"} bg-green-100 dark:bg-green-900/20 rounded-md`}>
                <Package className={`${isMobile ? "h-3 w-3" : "h-4 w-4"} text-green-600 dark:text-green-400`} />
              </div>
              Inventory by Category
            </CardTitle>
          </CardHeader>
          <CardContent className={isMobile ? "pb-4" : "pb-6"}>
            <ChartContainer
              config={{
                quantity: { label: "Quantity", color: "hsl(var(--chart-1))" },
              }}
              className={isMobile ? "h-[250px]" : "h-[350px]"}
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart margin={{ top: 10, right: 10, left: 10, bottom: 10 }}>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={isMobile ? false : ({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={isMobile ? 80 : 100}
                    fill="#8884d8"
                    dataKey="quantity"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className={isMobile ? "pb-3" : "pb-4"}>
            <CardTitle className={`flex items-center gap-2 ${isMobile ? "text-base" : "text-lg"}`}>
              <div className={`${isMobile ? "p-1" : "p-1.5"} bg-purple-100 dark:bg-purple-900/20 rounded-md`}>
                <Calendar className={`${isMobile ? "h-3 w-3" : "h-4 w-4"} text-purple-600 dark:text-purple-400`} />
              </div>
              Monthly Revenue Trend
            </CardTitle>
          </CardHeader>
          <CardContent className={isMobile ? "pb-4" : "pb-6"}>
            <ChartContainer
              config={{
                revenue: { label: "Revenue", color: "hsl(var(--chart-3))" },
              }}
              className={isMobile ? "h-[250px]" : "h-[350px]"}
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyRevenueData} margin={{ top: 10, right: 10, left: 10, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted-foreground))" opacity={0.3} />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: isMobile ? 10 : 12 }}
                    stroke="hsl(var(--muted-foreground))"
                  />
                  <YAxis tick={{ fontSize: isMobile ? 10 : 12 }} stroke="hsl(var(--muted-foreground))" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--color-revenue)"
                    strokeWidth={isMobile ? 3 : 4}
                    dot={{ fill: "var(--color-revenue)", strokeWidth: 2, r: isMobile ? 4 : 6 }}
                    activeDot={{ r: isMobile ? 6 : 8, stroke: "var(--color-revenue)", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow duration-200">
          <CardHeader className={isMobile ? "pb-3" : "pb-4"}>
            <CardTitle className={`flex items-center gap-2 ${isMobile ? "text-base" : "text-lg"}`}>
              <div className={`${isMobile ? "p-1" : "p-1.5"} bg-orange-100 dark:bg-orange-900/20 rounded-md`}>
                <ShoppingCart className={`${isMobile ? "h-3 w-3" : "h-4 w-4"} text-orange-600 dark:text-orange-400`} />
              </div>
              Top Selling Products
            </CardTitle>
          </CardHeader>
          <CardContent className={isMobile ? "pb-4" : "pb-6"}>
            <div
              className={`space-y-${isMobile ? "3" : "4"} ${isMobile ? "h-[250px]" : "h-[350px]"} overflow-y-auto pr-2`}
            >
              {topProducts.map((product, index) => (
                <div
                  key={product.id}
                  className={`flex items-center justify-between ${isMobile ? "p-2" : "p-3"} rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`${isMobile ? "w-8 h-8" : "w-10 h-10"} rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center ${isMobile ? "text-xs" : "text-sm"} font-bold text-primary`}
                    >
                      {index + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className={`font-semibold line-clamp-1 text-foreground ${isMobile ? "text-sm" : ""}`}>
                        {product.name}
                      </p>
                      <p className={`${isMobile ? "text-xs" : "text-sm"} text-muted-foreground`}>
                        {product.soldQuantity} sold • ${product.revenue.toFixed(2)} revenue
                      </p>
                    </div>
                  </div>
                  <Badge variant="secondary" className={`ml-2 shrink-0 ${isMobile ? "text-xs" : ""}`}>
                    {product.quantity} left
                  </Badge>
                </div>
              ))}
              {topProducts.length === 0 && (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  <p className={isMobile ? "text-sm" : ""}>No sales data available</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="hover:shadow-lg transition-shadow duration-200">
        <CardHeader className={isMobile ? "pb-3" : "pb-4"}>
          <CardTitle className={`flex items-center gap-2 ${isMobile ? "text-base" : "text-lg"}`}>
            <div className={`${isMobile ? "p-1" : "p-1.5"} bg-red-100 dark:bg-red-900/20 rounded-md`}>
              <AlertTriangle className={`${isMobile ? "h-3 w-3" : "h-4 w-4"} text-red-600 dark:text-red-400`} />
            </div>
            Stock Status Overview
          </CardTitle>
        </CardHeader>
        <CardContent className={isMobile ? "pb-4" : "pb-6"}>
          <div className={`grid ${isMobile ? "grid-cols-1 gap-4" : "grid-cols-1 md:grid-cols-3 gap-8"}`}>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className={`${isMobile ? "text-sm" : "text-sm"} font-medium text-foreground`}>Healthy Stock</span>
                <span
                  className={`${isMobile ? "text-sm" : "text-sm"} font-semibold text-green-600 dark:text-green-400`}
                >
                  {products.filter((p) => p.quantity > p.minStock).length} products
                </span>
              </div>
              <Progress
                value={(products.filter((p) => p.quantity > p.minStock).length / Math.max(products.length, 1)) * 100}
                className={`${isMobile ? "h-2" : "h-3"}`}
              />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className={`${isMobile ? "text-sm" : "text-sm"} font-medium text-foreground`}>Low Stock</span>
                <span
                  className={`${isMobile ? "text-sm" : "text-sm"} font-semibold text-orange-600 dark:text-orange-400`}
                >
                  {stats.lowStockCount} products
                </span>
              </div>
              <Progress
                value={(stats.lowStockCount / Math.max(products.length, 1)) * 100}
                className={`${isMobile ? "h-2" : "h-3"}`}
              />
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className={`${isMobile ? "text-sm" : "text-sm"} font-medium text-foreground`}>Out of Stock</span>
                <span className={`${isMobile ? "text-sm" : "text-sm"} font-semibold text-red-600 dark:text-red-400`}>
                  {stats.outOfStockCount} products
                </span>
              </div>
              <Progress
                value={(stats.outOfStockCount / Math.max(products.length, 1)) * 100}
                className={`${isMobile ? "h-2" : "h-3"}`}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
