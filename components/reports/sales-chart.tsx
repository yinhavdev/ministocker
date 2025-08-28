"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { XAxis, YAxis, ResponsiveContainer, LineChart, Line } from "recharts"
import type { Invoice } from "@/types/product"

interface SalesChartProps {
  invoices: Invoice[]
}

export function SalesChart({ invoices }: SalesChartProps) {
  // Generate monthly sales data
  const monthlySales = invoices
    .filter((invoice) => invoice.status === "paid")
    .reduce(
      (acc, invoice) => {
        const month = new Date(invoice.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })
        acc[month] = (acc[month] || 0) + invoice.total
        return acc
      },
      {} as Record<string, number>,
    )

  const chartData = Object.entries(monthlySales)
    .map(([month, total]) => ({ month, total: Number(total.toFixed(2)) }))
    .slice(-6) // Last 6 months

  const chartConfig = {
    total: {
      label: "Revenue",
      color: "hsl(var(--chart-1))",
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Revenue</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis dataKey="month" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line type="monotone" dataKey="total" stroke="var(--color-total)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
