"use client"

import { useState, useEffect } from "react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, X, Package, Eye, EyeOff } from "lucide-react"
import type { Product } from "@/types/product"

interface LowStockAlertProps {
  products: Product[]
  lowStockThreshold?: number
  onDismiss?: (productId: string) => void
  showAlerts?: boolean
}

export function LowStockAlert({ products, lowStockThreshold = 10, onDismiss, showAlerts = true }: LowStockAlertProps) {
  const [dismissedAlerts, setDismissedAlerts] = useState<Set<string>>(new Set())
  const [isMinimized, setIsMinimized] = useState(false)

  // Get low stock products that haven't been dismissed
  const lowStockProducts = products.filter(
    (product) => product.quantity <= lowStockThreshold && product.quantity > 0 && !dismissedAlerts.has(product.id),
  )

  // Get out of stock products that haven't been dismissed
  const outOfStockProducts = products.filter((product) => product.quantity === 0 && !dismissedAlerts.has(product.id))

  const handleDismiss = (productId: string) => {
    setDismissedAlerts((prev) => new Set([...prev, productId]))
    onDismiss?.(productId)
  }

  const handleDismissAll = () => {
    const allAlertIds = [...lowStockProducts, ...outOfStockProducts].map((p) => p.id)
    setDismissedAlerts((prev) => new Set([...prev, ...allAlertIds]))
  }

  // Load dismissed alerts from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("dismissed-stock-alerts")
    if (saved) {
      try {
        const dismissed = JSON.parse(saved)
        setDismissedAlerts(new Set(dismissed))
      } catch (error) {
        console.error("Error loading dismissed alerts:", error)
      }
    }
  }, [])

  // Save dismissed alerts to localStorage
  useEffect(() => {
    localStorage.setItem("dismissed-stock-alerts", JSON.stringify([...dismissedAlerts]))
  }, [dismissedAlerts])

  if (!showAlerts || (lowStockProducts.length === 0 && outOfStockProducts.length === 0)) {
    return null
  }

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsMinimized(false)}
          className="bg-background border-orange-200 text-orange-700 hover:bg-orange-50"
        >
          <AlertTriangle className="h-4 w-4 mr-2" />
          {lowStockProducts.length + outOfStockProducts.length} Stock Alerts
          <Eye className="h-4 w-4 ml-2" />
        </Button>
      </div>
    )
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 max-w-md">
      <Card className="border-orange-200 bg-orange-50/90 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-medium text-orange-800 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Stock Alerts
            </CardTitle>
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(true)}
                className="h-6 w-6 p-0 text-orange-600 hover:text-orange-800"
              >
                <EyeOff className="h-3 w-3" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDismissAll}
                className="h-6 w-6 p-0 text-orange-600 hover:text-orange-800"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-2 max-h-80 overflow-y-auto">
          {/* Out of Stock Alerts */}
          {outOfStockProducts.map((product) => (
            <Alert key={`out-${product.id}`} className="border-red-200 bg-red-50">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <div className="flex items-center justify-between w-full">
                <div className="flex-1">
                  <AlertTitle className="text-sm text-red-800">Out of Stock</AlertTitle>
                  <AlertDescription className="text-xs text-red-700">
                    <span className="font-medium">{product.name}</span>
                    <Badge variant="destructive" className="ml-2 text-xs">
                      0 left
                    </Badge>
                  </AlertDescription>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDismiss(product.id)}
                  className="h-6 w-6 p-0 text-red-600 hover:text-red-800 ml-2"
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            </Alert>
          ))}

          {/* Low Stock Alerts */}
          {lowStockProducts.map((product) => (
            <Alert key={`low-${product.id}`} className="border-amber-200 bg-amber-50">
              <Package className="h-4 w-4 text-amber-600" />
              <div className="flex items-center justify-between w-full">
                <div className="flex-1">
                  <AlertTitle className="text-sm text-amber-800">Low Stock</AlertTitle>
                  <AlertDescription className="text-xs text-amber-700">
                    <span className="font-medium">{product.name}</span>
                    <Badge variant="secondary" className="ml-2 text-xs bg-amber-100 text-amber-800">
                      {product.quantity} left
                    </Badge>
                  </AlertDescription>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleDismiss(product.id)}
                  className="h-6 w-6 p-0 text-amber-600 hover:text-amber-800 ml-2"
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            </Alert>
          ))}

          {(lowStockProducts.length > 0 || outOfStockProducts.length > 0) && (
            <div className="pt-2 border-t border-orange-200">
              <p className="text-xs text-orange-600 text-center">
                Click × to dismiss alerts or manage settings in the Settings tab
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export function useStockAlerts(products: Product[], lowStockThreshold = 10) {
  const lowStockCount = products.filter((p) => p.quantity <= lowStockThreshold && p.quantity > 0).length

  const outOfStockCount = products.filter((p) => p.quantity === 0).length

  const totalAlerts = lowStockCount + outOfStockCount

  return {
    lowStockCount,
    outOfStockCount,
    totalAlerts,
    hasAlerts: totalAlerts > 0,
  }
}
