"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { CreditCard, Banknote, Smartphone, CheckCircle } from "lucide-react"
import type { CartItem, CartSummary } from "@/hooks/use-cart"

interface CheckoutModalProps {
  cartItems: CartItem[]
  cartSummary: CartSummary
  discountPercent: number
  onCheckoutComplete: (orderData: OrderData) => void
  onClearCart: () => void
  trigger?: React.ReactNode
}

export interface OrderData {
  customerName: string
  customerEmail: string
  customerPhone: string
  paymentMethod: string
  items: CartItem[]
  summary: CartSummary
  discountPercent: number
  notes: string
  timestamp: Date
}

export function CheckoutModal({
  cartItems,
  cartSummary,
  discountPercent,
  onCheckoutComplete,
  onClearCart,
  trigger,
}: CheckoutModalProps) {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState<"details" | "payment" | "confirmation">("details")
  const [customerName, setCustomerName] = useState("")
  const [customerEmail, setCustomerEmail] = useState("")
  const [customerPhone, setCustomerPhone] = useState("")
  const [paymentMethod, setPaymentMethod] = useState("cash")
  const [notes, setNotes] = useState("")
  const [processing, setProcessing] = useState(false)

  const handleNextStep = () => {
    if (step === "details") {
      setStep("payment")
    } else if (step === "payment") {
      handleProcessPayment()
    }
  }

  const handleProcessPayment = async () => {
    setProcessing(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const orderData: OrderData = {
      customerName,
      customerEmail,
      customerPhone,
      paymentMethod,
      items: cartItems,
      summary: cartSummary,
      discountPercent,
      notes,
      timestamp: new Date(),
    }

    onCheckoutComplete(orderData)
    setStep("confirmation")
    setProcessing(false)
  }

  const handleClose = () => {
    setOpen(false)
    if (step === "confirmation") {
      onClearCart()
      resetForm()
    }
  }

  const resetForm = () => {
    setStep("details")
    setCustomerName("")
    setCustomerEmail("")
    setCustomerPhone("")
    setPaymentMethod("cash")
    setNotes("")
  }

  const isDetailsValid = customerName.trim() !== ""

  const paymentMethods = [
    { id: "cash", label: "Cash", icon: Banknote },
    { id: "card", label: "Credit/Debit Card", icon: CreditCard },
    { id: "mobile", label: "Mobile Payment", icon: Smartphone },
  ]

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="w-full" size="lg">
            <CreditCard className="h-4 w-4 mr-2" />
            Checkout - ${cartSummary.total.toFixed(2)}
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="max-w-2xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {step === "details" && "Customer Details"}
            {step === "payment" && "Payment Method"}
            {step === "confirmation" && (
              <>
                <CheckCircle className="h-5 w-5 text-green-600" />
                Order Complete
              </>
            )}
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[70vh]">
          <div className="space-y-6">
            {/* Order Summary - Always visible */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  {cartItems.map((item) => (
                    <div key={item.product.id} className="flex justify-between text-sm">
                      <span>
                        {item.product.name} x {item.quantity}
                      </span>
                      <span>${item.subtotal.toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <Separator />

                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${cartSummary.subtotal.toFixed(2)}</span>
                  </div>

                  {cartSummary.discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount ({discountPercent}%)</span>
                      <span>-${cartSummary.discount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${cartSummary.tax.toFixed(2)}</span>
                  </div>

                  <Separator />

                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${cartSummary.total.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Step Content */}
            {step === "details" && (
              <Card>
                <CardHeader>
                  <CardTitle>Customer Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="customerName">Customer Name *</Label>
                      <Input
                        id="customerName"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Enter customer name"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="customerPhone">Phone Number</Label>
                      <Input
                        id="customerPhone"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="Enter phone number"
                        type="tel"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="customerEmail">Email Address</Label>
                    <Input
                      id="customerEmail"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="Enter email address"
                      type="email"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">Order Notes</Label>
                    <Textarea
                      id="notes"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any special instructions or notes"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            )}

            {step === "payment" && (
              <Card>
                <CardHeader>
                  <CardTitle>Select Payment Method</CardTitle>
                </CardHeader>
                <CardContent>
                  <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                    <div className="space-y-3">
                      {paymentMethods.map((method) => {
                        const Icon = method.icon
                        return (
                          <div
                            key={method.id}
                            className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/50"
                          >
                            <RadioGroupItem value={method.id} id={method.id} />
                            <Icon className="h-5 w-5" />
                            <Label htmlFor={method.id} className="flex-1 cursor-pointer">
                              {method.label}
                            </Label>
                          </div>
                        )
                      })}
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>
            )}

            {step === "confirmation" && (
              <Card>
                <CardContent className="text-center py-8">
                  <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold mb-2">Payment Successful!</h3>
                  <p className="text-muted-foreground mb-4">Thank you for your purchase, {customerName}</p>
                  <Badge variant="secondary" className="text-lg px-4 py-2">
                    Order Total: ${cartSummary.total.toFixed(2)}
                  </Badge>
                  <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                    <p>Payment Method: {paymentMethods.find((m) => m.id === paymentMethod)?.label}</p>
                    <p>Transaction Date: {new Date().toLocaleString()}</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </ScrollArea>

        {/* Action Buttons */}
        <div className="flex justify-between pt-4">
          <Button variant="outline" onClick={handleClose}>
            {step === "confirmation" ? "Close" : "Cancel"}
          </Button>

          {step !== "confirmation" && (
            <Button onClick={handleNextStep} disabled={step === "details" && !isDetailsValid} loading={processing}>
              {step === "details" && "Continue to Payment"}
              {step === "payment" && (processing ? "Processing..." : `Pay ${cartSummary.total.toFixed(2)}`)}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
