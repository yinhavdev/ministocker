"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { ProductFormModal } from "@/components/product-form-modal"
import { ProductTable } from "@/components/product-table"
import { InvoiceFormModal } from "@/components/invoice-form-modal"
import { InvoiceTable } from "@/components/invoice-table"
import { InvoiceView } from "@/components/invoice-view"
import { ReportsDashboard } from "@/components/reports/reports-dashboard"
import { EnhancedDashboard } from "@/components/dashboard/enhanced-dashboard"
import { POSProductBrowser } from "@/components/pos/pos-product-browser"
import { ShoppingCart } from "@/components/pos/shopping-cart"
import { LoginPage } from "@/components/auth/login-page"
import { AuthProvider, useAuth } from "@/hooks/use-auth"
import { useProducts } from "@/hooks/use-products"
import { useInvoices } from "@/hooks/use-invoices"
import { useCart } from "@/hooks/use-cart"
import type { Product, Invoice } from "@/types/product"
import type { OrderData } from "@/components/pos/checkout-modal"
import { Package, LogOut, User, Plus } from "lucide-react"
import { SettingsPage } from "@/components/settings/settings-page"
import { ThemeToggle } from "@/components/theme-toggle"
import { LowStockAlert, useStockAlerts } from "@/components/alerts/low-stock-alert"
import { useIsMobile } from "@/components/ui/use-mobile"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

function StockManagerApp() {
  const { user, logout } = useAuth()
  const isMobile = useIsMobile()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const {
    products,
    loading: productsLoading,
    addProduct,
    updateProduct,
    deleteProduct,
    getLowStockProducts,
    searchProducts,
  } = useProducts()

  const {
    invoices,
    loading: invoicesLoading,
    addInvoice,
    updateInvoice,
    deleteInvoice,
    searchInvoices,
    getTotalRevenue,
    getOverdueInvoices,
  } = useInvoices()

  const {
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
  } = useCart()

  const [viewingInvoice, setViewingInvoice] = useState<Invoice | null>(null)
  const [productSearchQuery, setProductSearchQuery] = useState("")
  const [invoiceSearchQuery, setInvoiceSearchQuery] = useState("")
  const [posSearchQuery, setPosSearchQuery] = useState("")

  // Added alert settings state
  const [alertSettings, setAlertSettings] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("stock-alert-settings")
      if (saved) {
        try {
          return JSON.parse(saved)
        } catch (error) {
          console.error("Error loading alert settings:", error)
        }
      }
    }
    return {
      enableLowStockAlerts: true,
      lowStockThreshold: 10,
      alertPosition: "bottom-right",
      alertSound: false,
      autoHideAlerts: false,
      autoHideDelay: 10,
    }
  })

  // Added stock alerts hook
  const stockAlerts = useStockAlerts(products, alertSettings.lowStockThreshold)

  // Filter products based on search query
  const filteredProducts = useMemo(() => {
    if (!productSearchQuery.trim()) return products
    return searchProducts(productSearchQuery)
  }, [products, productSearchQuery, searchProducts])

  // Filter invoices based on search query
  const filteredInvoices = useMemo(() => {
    if (!invoiceSearchQuery.trim()) return invoices
    return searchInvoices(invoiceSearchQuery)
  }, [invoices, invoiceSearchQuery, searchInvoices])

  const handleAddProduct = (productData: Omit<Product, "id" | "createdAt" | "updatedAt">) => {
    addProduct(productData)
  }

  const handleUpdateProduct = (productData: Omit<Product, "id" | "createdAt" | "updatedAt">, product: Product) => {
    updateProduct(product.id, productData)
  }

  const handleAddInvoice = (invoiceData: Omit<Invoice, "id" | "invoiceNumber" | "createdAt">) => {
    addInvoice(invoiceData)
  }

  const handleUpdateInvoice = (invoiceData: Omit<Invoice, "id" | "invoiceNumber" | "createdAt">, invoice: Invoice) => {
    updateInvoice(invoice.id, invoiceData)
  }

  const handleViewInvoice = (invoice: Invoice) => {
    setViewingInvoice(invoice)
  }

  const handleBackFromView = () => {
    setViewingInvoice(null)
  }

  const handleAddToCart = (product: Product, quantity: number) => {
    addToCart(product, quantity)
  }

  const handleCheckoutComplete = (orderData: OrderData) => {
    // Create invoice from order data
    const invoiceData = {
      customerName: orderData.customerName,
      customerEmail: orderData.customerEmail,
      customerPhone: orderData.customerPhone,
      items: orderData.items.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
        total: item.subtotal,
      })),
      subtotal: orderData.summary.subtotal,
      tax: orderData.summary.tax,
      discount: orderData.summary.discount,
      total: orderData.summary.total,
      status: "paid" as const,
      dueDate: new Date(),
      notes: orderData.notes,
    }

    addInvoice(invoiceData)

    // Update product quantities
    orderData.items.forEach((item) => {
      const updatedProduct = {
        ...item.product,
        quantity: item.product.quantity - item.quantity,
      }
      updateProduct(item.product.id, updatedProduct)
    })

    console.log("Order completed successfully:", orderData)
  }

  // Added alert settings update handler
  const handleAlertSettingChange = (key: string, value: any) => {
    const newSettings = { ...alertSettings, [key]: value }
    setAlertSettings(newSettings)
    localStorage.setItem("stock-alert-settings", JSON.stringify(newSettings))
  }

  if (productsLoading || invoicesLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <p className="text-muted-foreground">Loading stock manager...</p>
        </div>
      </div>
    )
  }

  // Show invoice view if viewing an invoice
  if (viewingInvoice) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto p-3 sm:p-6">
          <InvoiceView invoice={viewingInvoice} onBack={handleBackFromView} />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-3 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-bold truncate">Stock Manager</h1>
            <p className="text-sm sm:text-base text-muted-foreground hidden sm:block">
              Manage your inventory and invoices efficiently
            </p>
            {stockAlerts.hasAlerts && (
              <div className="flex flex-wrap items-center gap-1 sm:gap-2 mt-2">
                <span className="text-xs sm:text-sm text-orange-600 font-medium">
                  {stockAlerts.totalAlerts} Alert{stockAlerts.totalAlerts !== 1 ? "s" : ""}
                </span>
                {stockAlerts.outOfStockCount > 0 && (
                  <span className="text-xs bg-red-100 text-red-700 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                    {stockAlerts.outOfStockCount} Out
                  </span>
                )}
                {stockAlerts.lowStockCount > 0 && (
                  <span className="text-xs bg-amber-100 text-amber-700 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                    {stockAlerts.lowStockCount} Low
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-4">
            <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
              <User className="h-3 w-3 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Welcome,</span>
              <span className="truncate max-w-20 sm:max-w-none">{user?.username}</span>
            </div>

            {isMobile ? (
              <div className="flex items-center gap-1">
                <ThemeToggle />
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button size="sm" className="h-8 w-8 p-0">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <ProductFormModal onSubmit={handleAddProduct} />
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <InvoiceFormModal products={products} onSubmit={handleAddInvoice} />
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button variant="outline" size="sm" onClick={logout} className="h-8 w-8 p-0 bg-transparent">
                  <LogOut className="h-3 w-3" />
                </Button>
              </div>
            ) : (
              <div className="flex gap-2">
                <ThemeToggle />
                <InvoiceFormModal products={products} onSubmit={handleAddInvoice} />
                <ProductFormModal onSubmit={handleAddProduct} />
                <Button variant="outline" onClick={logout} className="flex items-center gap-2 bg-transparent">
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </div>
            )}
          </div>
        </div>

        <Tabs defaultValue="dashboard" className="space-y-4 sm:space-y-6">
          <TabsList
            className={`${isMobile ? "flex w-full overflow-x-auto scrollbar-hide" : "grid w-full grid-cols-6"}`}
          >
            <TabsTrigger value="dashboard" className={isMobile ? "flex-shrink-0 px-3" : ""}>
              {isMobile ? "Home" : "Dashboard"}
            </TabsTrigger>
            <TabsTrigger value="products" className={isMobile ? "flex-shrink-0 px-3" : ""}>
              Products
            </TabsTrigger>
            <TabsTrigger value="invoices" className={isMobile ? "flex-shrink-0 px-3" : ""}>
              Invoices
            </TabsTrigger>
            <TabsTrigger value="pos" className={isMobile ? "flex-shrink-0 px-3" : ""}>
              POS
            </TabsTrigger>
            <TabsTrigger value="reports" className={isMobile ? "flex-shrink-0 px-3" : ""}>
              Reports
            </TabsTrigger>
            <TabsTrigger value="settings" className={isMobile ? "flex-shrink-0 px-3" : ""}>
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-4 sm:space-y-6">
            <EnhancedDashboard
              products={products}
              invoices={invoices}
              getLowStockProducts={getLowStockProducts}
              getTotalRevenue={getTotalRevenue}
              getOverdueInvoices={getOverdueInvoices}
            />
          </TabsContent>

          <TabsContent value="products">
            <Card>
              <CardHeader className="pb-3 sm:pb-6">
                <CardTitle className="text-lg sm:text-xl">Product Inventory</CardTitle>
              </CardHeader>
              <CardContent className="p-3 sm:p-6">
                <ProductTable
                  products={filteredProducts}
                  onEdit={(product) => handleUpdateProduct}
                  onDelete={deleteProduct}
                  searchQuery={productSearchQuery}
                  onSearchChange={setProductSearchQuery}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="invoices">
            <Card>
              <CardHeader className="pb-3 sm:pb-6">
                <CardTitle className="text-lg sm:text-xl">Invoice Management</CardTitle>
              </CardHeader>
              <CardContent className="p-3 sm:p-6">
                <InvoiceTable
                  invoices={filteredInvoices}
                  onEdit={(invoice) => handleUpdateInvoice}
                  onDelete={deleteInvoice}
                  onView={handleViewInvoice}
                  searchQuery={invoiceSearchQuery}
                  onSearchChange={setInvoiceSearchQuery}
                  products={products}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pos">
            <div className="flex flex-col lg:grid lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="lg:col-span-2 order-2 lg:order-1">
                <Card>
                  <CardHeader className="pb-3 sm:pb-6">
                    <CardTitle className="text-lg sm:text-xl">Point of Sale</CardTitle>
                    <p className="text-sm text-muted-foreground hidden sm:block">
                      Browse products and add them to cart
                    </p>
                  </CardHeader>
                  <CardContent className="p-3 sm:p-6">
                    <POSProductBrowser
                      products={products}
                      onAddToCart={handleAddToCart}
                      searchQuery={posSearchQuery}
                      onSearchChange={setPosSearchQuery}
                    />
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-1 order-1 lg:order-2">
                <ShoppingCart
                  cartItems={cartItems}
                  cartSummary={cartSummary}
                  discountPercent={discountPercent}
                  discountAmount={discountAmount}
                  discountType={discountType}
                  deliveryPrice={deliveryPrice}
                  includeDelivery={includeDelivery}
                  onUpdateQuantity={updateQuantity}
                  onRemoveItem={removeFromCart}
                  onApplyDiscount={applyDiscount}
                  onToggleDelivery={toggleDelivery}
                  onUpdateDeliveryPrice={updateDeliveryPrice}
                  onCheckoutComplete={handleCheckoutComplete}
                  onClearCart={clearCart}
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="reports">
            <ReportsDashboard products={products} invoices={invoices} />
          </TabsContent>

          <TabsContent value="settings">
            <SettingsPage />
          </TabsContent>
        </Tabs>

        <LowStockAlert
          products={products}
          lowStockThreshold={alertSettings.lowStockThreshold}
          showAlerts={alertSettings.enableLowStockAlerts}
        />
      </div>
    </div>
  )
}

function AuthenticatedApp() {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground animate-pulse" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <LoginPage />
  }

  return <StockManagerApp />
}

export default function StockManager() {
  return (
    <AuthProvider>
      <AuthenticatedApp />
    </AuthProvider>
  )
}
