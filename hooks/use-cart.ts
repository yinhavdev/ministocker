"use client"

import { useState, useCallback, useMemo } from "react"
import type { Product } from "@/types/product"

export interface CartItem {
  product: Product
  quantity: number
  subtotal: number
}

export interface CartSummary {
  subtotal: number
  tax: number
  discount: number
  delivery: number
  total: number
  itemCount: number
}

export function useCart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [discountPercent, setDiscountPercent] = useState(0)
  const [discountAmount, setDiscountAmount] = useState(0)
  const [discountType, setDiscountType] = useState<"percent" | "amount">("percent")
  const [deliveryPrice, setDeliveryPrice] = useState(5.99) // Default delivery price
  const [includeDelivery, setIncludeDelivery] = useState(false)
  const taxRate = 0.08 // 8% tax rate

  const addToCart = useCallback((product: Product, quantity: number) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.product.id === product.id)

      if (existingItem) {
        return prev.map((item) =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
                subtotal: (item.quantity + quantity) * product.price,
              }
            : item,
        )
      } else {
        return [
          ...prev,
          {
            product,
            quantity,
            subtotal: quantity * product.price,
          },
        ]
      }
    })
  }, [])

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }

    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? {
              ...item,
              quantity,
              subtotal: quantity * item.product.price,
            }
          : item,
      ),
    )
  }, [])

  const removeFromCart = useCallback((productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId))
  }, [])

  const clearCart = useCallback(() => {
    setCartItems([])
    setDiscountPercent(0)
    setDiscountAmount(0)
    setIncludeDelivery(false)
  }, [])

  const applyDiscount = useCallback((value: number, type: "percent" | "amount" = "percent") => {
    setDiscountType(type)
    if (type === "percent") {
      setDiscountPercent(Math.max(0, Math.min(100, value)))
      setDiscountAmount(0)
    } else {
      setDiscountAmount(Math.max(0, value))
      setDiscountPercent(0)
    }
  }, [])

  const toggleDelivery = useCallback(() => {
    setIncludeDelivery((prev) => !prev)
  }, [])

  const updateDeliveryPrice = useCallback((price: number) => {
    setDeliveryPrice(Math.max(0, price))
  }, [])

  const cartSummary: CartSummary = useMemo(() => {
    const subtotal = cartItems.reduce((sum, item) => sum + item.subtotal, 0)

    let discount = 0
    if (discountType === "percent") {
      discount = subtotal * (discountPercent / 100)
    } else {
      discount = Math.min(discountAmount, subtotal)
    }

    const discountedSubtotal = subtotal - discount
    const delivery = includeDelivery ? deliveryPrice : 0
    const tax = (discountedSubtotal + delivery) * taxRate
    const total = discountedSubtotal + delivery + tax
    const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

    return {
      subtotal,
      tax,
      discount,
      delivery,
      total,
      itemCount,
    }
  }, [cartItems, discountPercent, discountAmount, discountType, deliveryPrice, includeDelivery, taxRate])

  return {
    cartItems,
    cartSummary,
    discountPercent,
    discountAmount,
    discountType,
    deliveryPrice,
    includeDelivery,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    applyDiscount,
    toggleDelivery,
    updateDeliveryPrice,
  }
}
