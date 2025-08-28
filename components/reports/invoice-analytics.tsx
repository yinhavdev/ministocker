"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"
import type { Invoice } from "@/types/product"

interface InvoiceAnalyticsProps {
  invoices: Invoice[]
}

export function InvoiceAnalytics({ invoices }: InvoiceAnalyticsProps) {
  // Calculate invoice status distribution
  const statusData = invoices.reduce(
    (acc, invoice) => {
      acc[invoice.status] = (acc[invoice.status] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  const pieData = Object.entries(statusData).map(([status, count]) => ({
    name: status.charAt(0).toUpperCase() + status.slice(1),
    value: count,
    status,
  }))

  const COLORS = {
    draft: "hsl(var(--chart-1))",
    sent: "hsl(var(--chart-2))",
    paid: "hsl(var(--chart-3))",
    overdue: "hsl(var(--chart-4))",
  }

  const chartConfig = {
    draft: { label: "Draft", color: COLORS.draft },
    sent: { label: "Sent", color: COLORS.sent },
    paid: { label: "Paid", color: COLORS.paid },
    overdue: { label: "Overdue", color: COLORS.overdue },
  }

  // Calculate key metrics
  const totalInvoices = invoices.length
  const paidInvoices = invoices.filter((inv) => inv.status === "paid").length
  const overdueInvoices = invoices.filter((inv) => inv.status === "overdue").length
  const totalRevenue = invoices.filter((inv) => inv.status === "paid").reduce((sum, inv) => sum + inv.total, 0)
  const averageInvoiceValue = totalInvoices > 0 ? totalRevenue / paidInvoices || 0 : 0

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Invoice Status Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.status as keyof typeof COLORS]} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Invoice Metrics</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold">{totalInvoices}</div>
              <div className="text-sm text-muted-foreground">Total Invoices</div>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold">{paidInvoices}</div>
              <div className="text-sm text-muted-foreground">Paid Invoices</div>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold text-red-600">{overdueInvoices}</div>
              <div className="text-sm text-muted-foreground">Overdue</div>
            </div>
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-2xl font-bold">${averageInvoiceValue.toFixed(2)}</div>
              <div className="text-sm text-muted-foreground">Avg Invoice</div>
            </div>
          </div>
          <div className="text-center p-4 bg-primary/10 rounded-lg">
            <div className="text-3xl font-bold text-primary">${totalRevenue.toFixed(2)}</div>
            <div className="text-sm text-muted-foreground">Total Revenue</div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
