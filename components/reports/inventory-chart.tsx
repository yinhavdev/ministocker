"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts"
import type { Product } from "@/types/product"

interface InventoryChartProps {
  products: Product[]
}

export function InventoryChart({ products }: InventoryChartProps) {
  // Group products by category and calculate total value
  const categoryData = products.reduce(
    (acc, product) => {
      const category = product.category
      if (!acc[category]) {
        acc[category] = { category, value: 0, quantity: 0 }
      }
      acc[category].value += product.price * product.quantity
      acc[category].quantity += product.quantity
      return acc
    },
    {} as Record<string, { category: string; value: number; quantity: number }>,
  )

  const chartData = Object.values(categoryData).map((item) => ({
    ...item,
    value: Number(item.value.toFixed(2)),
  }))

  const chartConfig = {
    value: {
      label: "Value ($)",
      color: "hsl(var(--chart-2))",
    },
    quantity: {
      label: "Quantity",
      color: "hsl(var(--chart-3))",
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Inventory by Category</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="category" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="value" fill="var(--color-value)" />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
