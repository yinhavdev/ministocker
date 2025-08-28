"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckoutModal, type OrderData } from "./checkout-modal"
import { ShoppingCartIcon, MinusIcon, PlusIcon, TrashIcon, PercentIcon, DollarSignIcon, TruckIcon } from "lucide-react"
import type { CartItem, CartSummary } from "@/hooks/use-cart"
import { useIsMobile } from "@/components/ui/use-mobile"

interface CartProps {
  cartItems: CartItem[]
  cartSummary: CartSummary
  discountPercent: number
  discountAmount: number
  discountType: "percent" | "amount"
  deliveryPrice: number
  includeDelivery: boolean
  onUpdateQuantity: (productId: string, quantity: number) => void
  onRemoveItem: (productId: string) => void
  onApplyDiscount: (value: number, type: "percent" | "amount") => void
  onToggleDelivery: () => void
  onUpdateDeliveryPrice: (price: number) => void
  onCheckoutComplete: (orderData: OrderData) => void
  onClearCart: () => void
}

export function ShoppingCart({
  cartItems,
  cartSummary,
  discountPercent,
  discountAmount,
  discountType,
  deliveryPrice,
  includeDelivery,
  onUpdateQuantity,
  onRemoveItem,
  onApplyDiscount,
  onToggleDelivery,
  onUpdateDeliveryPrice,
  onCheckoutComplete,
  onClearCart,
}: CartProps) {
  const [discountInput, setDiscountInput] = useState("")
  const [selectedDiscountType, setSelectedDiscountType] = useState<"percent" | "amount">("percent")
  const [deliveryInput, setDeliveryInput] = useState(deliveryPrice.toString())
  const isMobile = useIsMobile()

  const handleApplyDiscount = () => {
    const value = Number.parseFloat(discountInput) || 0
    onApplyDiscount(value, selectedDiscountType)
    setDiscountInput("")
  }

  const handleDeliveryPriceChange = () => {
    const price = Number.parseFloat(deliveryInput) || 0
    onUpdateDeliveryPrice(price)
  }

  const handleQuantityChange = (productId: string, change: number) => {
    const item = cartItems.find((item) => item.product.id === productId)
    if (item) {
      const newQuantity = item.quantity + change
      if (newQuantity > 0 && newQuantity <= item.product.quantity) {
        onUpdateQuantity(productId, newQuantity)
      }
    }
  }

  if (cartItems.length === 0) {
    return (
      <Card className="h-full">
        <CardHeader className={isMobile ? "pb-3" : ""}>
          <CardTitle className={`flex items-center gap-2 ${isMobile ? "text-lg" : ""}`}>
            <ShoppingCartIcon className={`${isMobile ? "h-5 w-5" : "h-5 w-5"}`} />
            Shopping Cart
          </CardTitle>
        </CardHeader>
        <CardContent className={`flex flex-col items-center justify-center ${isMobile ? "h-48 py-8" : "h-64"}`}>
          <ShoppingCartIcon className={`${isMobile ? "h-16 w-16" : "h-12 w-12"} text-muted-foreground mb-4`} />
          <p className={`${isMobile ? "text-lg" : "text-lg"} font-medium`}>Your cart is empty</p>
          <p className={`${isMobile ? "text-sm" : ""} text-muted-foreground`}>Add products to get started</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className={`flex-shrink-0 ${isMobile ? "pb-3" : ""}`}>
        <div className="flex items-center justify-between">
          <CardTitle className={`flex items-center gap-2 ${isMobile ? "text-lg" : ""}`}>
            <ShoppingCartIcon className={`${isMobile ? "h-5 w-5" : "h-5 w-5"}`} />
            {isMobile ? "Cart" : "Shopping Cart"}
            <Badge variant="secondary">{cartSummary.itemCount}</Badge>
          </CardTitle>
          <Button
            variant="outline"
            size={isMobile ? "sm" : "sm"}
            onClick={onClearCart}
            className={isMobile ? "text-xs px-2" : ""}
          >
            Clear
          </Button>
        </div>
      </CardHeader>

      <CardContent className={`flex-1 flex flex-col ${isMobile ? "space-y-3 p-3" : "space-y-4"}`}>
        <ScrollArea className="flex-1">
          <div className={isMobile ? "space-y-2" : "space-y-3"}>
            {cartItems.map((item) => (
              <div
                key={item.product.id}
                className={`flex items-center gap-3 ${
                  isMobile ? "p-3" : "p-4"
                } border rounded-xl bg-gradient-to-r from-background to-muted/20 hover:shadow-md transition-all duration-200`}
              >
                <div
                  className={`${
                    isMobile ? "w-10 h-10" : "w-12 h-12"
                  } bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0`}
                >
                  <span className={`${isMobile ? "text-sm" : "text-lg"} font-bold text-primary`}>
                    {item.product.name.charAt(0).toUpperCase()}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className={`font-semibold ${isMobile ? "text-sm" : "text-base"} line-clamp-1`}>
                    {item.product.name}
                  </h4>
                  <div className={`flex items-center gap-2 ${isMobile ? "mt-0.5" : "mt-1"}`}>
                    <span className={`${isMobile ? "text-xs" : "text-sm"} text-muted-foreground`}>
                      ${item.product.price.toFixed(2)} each
                    </span>
                    {!isMobile && (
                      <Badge variant="outline" className="text-xs">
                        {item.product.quantity} in stock
                      </Badge>
                    )}
                  </div>
                </div>

                <div className={`flex items-center gap-1 bg-muted/50 rounded-lg ${isMobile ? "p-0.5" : "p-1"}`}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleQuantityChange(item.product.id, -1)}
                    disabled={item.quantity <= 1}
                    className={`${isMobile ? "h-7 w-7" : "h-8 w-8"} p-0`}
                  >
                    <MinusIcon className={`${isMobile ? "h-3 w-3" : "h-3 w-3"}`} />
                  </Button>

                  <span className={`${isMobile ? "w-6 text-xs" : "w-8 text-sm"} text-center font-semibold`}>
                    {item.quantity}
                  </span>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleQuantityChange(item.product.id, 1)}
                    disabled={item.quantity >= item.product.quantity}
                    className={`${isMobile ? "h-7 w-7" : "h-8 w-8"} p-0`}
                  >
                    <PlusIcon className={`${isMobile ? "h-3 w-3" : "h-3 w-3"}`} />
                  </Button>
                </div>

                <div className="text-right flex-shrink-0">
                  <p className={`font-bold ${isMobile ? "text-sm" : "text-lg"}`}>${item.subtotal.toFixed(2)}</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onRemoveItem(item.product.id)}
                    className={`text-destructive hover:text-destructive hover:bg-destructive/10 ${
                      isMobile ? "h-5 w-5 mt-0.5" : "h-6 w-6 mt-1"
                    } p-0`}
                  >
                    <TrashIcon className={`${isMobile ? "h-3 w-3" : "h-3 w-3"}`} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="flex-shrink-0 space-y-3">
          <Separator />

          <div className="space-y-3">
            <Label className={`${isMobile ? "text-sm" : "text-sm"} font-medium`}>Apply Discount</Label>

            <div className={`flex gap-2 ${isMobile ? "flex-col" : ""}`}>
              <Select
                value={selectedDiscountType}
                onValueChange={(value: "percent" | "amount") => setSelectedDiscountType(value)}
              >
                <SelectTrigger className={isMobile ? "w-full h-11" : "w-24"}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="percent">Percentage (%)</SelectItem>
                  <SelectItem value="amount">Fixed Amount ($)</SelectItem>
                </SelectContent>
              </Select>

              <div className={`flex gap-2 ${isMobile ? "w-full" : "flex-1"}`}>
                <Input
                  placeholder={selectedDiscountType === "percent" ? "0-100" : "0.00"}
                  value={discountInput}
                  onChange={(e) => setDiscountInput(e.target.value)}
                  type="number"
                  min="0"
                  max={selectedDiscountType === "percent" ? "100" : undefined}
                  step={selectedDiscountType === "percent" ? "1" : "0.01"}
                  className={`flex-1 ${isMobile ? "h-11 text-base" : ""}`}
                />

                <Button variant="outline" onClick={handleApplyDiscount} className={isMobile ? "h-11 px-4" : ""}>
                  {selectedDiscountType === "percent" ? (
                    <PercentIcon className={`${isMobile ? "h-4 w-4 mr-2" : "h-4 w-4 mr-1"}`} />
                  ) : (
                    <DollarSignIcon className={`${isMobile ? "h-4 w-4 mr-2" : "h-4 w-4 mr-1"}`} />
                  )}
                  {isMobile ? "Apply" : "Apply"}
                </Button>
              </div>
            </div>

            {(discountPercent > 0 || discountAmount > 0) && (
              <div
                className={`flex justify-between ${
                  isMobile ? "text-sm" : "text-sm"
                } bg-green-50 dark:bg-green-950/20 p-2 rounded-lg`}
              >
                <span className="text-green-700 dark:text-green-400 font-medium">
                  Discount {discountType === "percent" ? `(${discountPercent}%)` : `($${discountAmount})`}
                </span>
                <span className="text-green-700 dark:text-green-400 font-medium">
                  -${cartSummary.discount.toFixed(2)}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex-shrink-0 space-y-3">
          <Separator />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label
                htmlFor="delivery-toggle"
                className={`${isMobile ? "text-sm" : "text-sm"} font-medium flex items-center gap-2`}
              >
                <TruckIcon className="h-4 w-4" />
                Include Delivery
              </Label>
              <Switch id="delivery-toggle" checked={includeDelivery} onCheckedChange={onToggleDelivery} />
            </div>

            {includeDelivery && (
              <div className={`flex gap-2 ${isMobile ? "flex-col" : ""}`}>
                <Input
                  placeholder="Delivery price"
                  value={deliveryInput}
                  onChange={(e) => setDeliveryInput(e.target.value)}
                  type="number"
                  min="0"
                  step="0.01"
                  className={`flex-1 ${isMobile ? "h-11 text-base" : ""}`}
                />
                <Button variant="outline" onClick={handleDeliveryPriceChange} className={isMobile ? "h-11" : ""}>
                  Update
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="flex-shrink-0 space-y-2">
          <Separator />

          <div className={`space-y-2 bg-muted/30 ${isMobile ? "p-3" : "p-4"} rounded-lg`}>
            <div className={`flex justify-between ${isMobile ? "text-sm" : "text-sm"}`}>
              <span>Subtotal</span>
              <span>${cartSummary.subtotal.toFixed(2)}</span>
            </div>

            {cartSummary.discount > 0 && (
              <div className={`flex justify-between ${isMobile ? "text-sm" : "text-sm"} text-green-600`}>
                <span>Discount</span>
                <span>-${cartSummary.discount.toFixed(2)}</span>
              </div>
            )}

            {cartSummary.delivery > 0 && (
              <div className={`flex justify-between ${isMobile ? "text-sm" : "text-sm"}`}>
                <span>Delivery</span>
                <span>${cartSummary.delivery.toFixed(2)}</span>
              </div>
            )}

            <div className={`flex justify-between ${isMobile ? "text-sm" : "text-sm"}`}>
              <span>Tax (8%)</span>
              <span>${cartSummary.tax.toFixed(2)}</span>
            </div>

            <Separator />

            <div className={`flex justify-between ${isMobile ? "text-lg" : "text-xl"} font-bold`}>
              <span>Total</span>
              <span>${cartSummary.total.toFixed(2)}</span>
            </div>
          </div>

          <CheckoutModal
            cartItems={cartItems}
            cartSummary={cartSummary}
            discountPercent={discountPercent}
            onCheckoutComplete={onCheckoutComplete}
            onClearCart={onClearCart}
          />
        </div>
      </CardContent>
    </Card>
  )
}
