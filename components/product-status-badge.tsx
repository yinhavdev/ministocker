import { Badge } from "@/components/ui/badge"
import { AlertTriangle, CheckCircle, XCircle } from "lucide-react"
import type { Product } from "@/types/product"

interface ProductStatusBadgeProps {
  product: Product
  lowStockThreshold?: number
}

export function ProductStatusBadge({ product, lowStockThreshold = 10 }: ProductStatusBadgeProps) {
  const getStatus = () => {
    if (product.quantity === 0) {
      return {
        status: "out-of-stock",
        label: "Out of Stock",
        variant: "destructive" as const,
        icon: XCircle,
        className: "bg-[var(--color-status-out-stock)] text-white border-0",
      }
    }

    if (product.quantity <= lowStockThreshold) {
      return {
        status: "low-stock",
        label: "Low Stock",
        variant: "secondary" as const,
        icon: AlertTriangle,
        className: "bg-[var(--color-status-low-stock)] text-white border-0",
      }
    }

    return {
      status: "in-stock",
      label: "In Stock",
      variant: "default" as const,
      icon: CheckCircle,
      className: "bg-[var(--color-status-in-stock)] text-white border-0",
    }
  }

  const { label, icon: Icon, className } = getStatus()

  return (
    <Badge className={className}>
      <Icon className="h-3 w-3 mr-1" />
      {label}
    </Badge>
  )
}

export function getProductStatus(product: Product, lowStockThreshold = 10) {
  if (product.quantity === 0) return "out-of-stock"
  if (product.quantity <= lowStockThreshold) return "low-stock"
  return "in-stock"
}
