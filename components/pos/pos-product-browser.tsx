"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, Package, X, Filter } from "lucide-react"
import type { Product } from "@/types/product"
import { ProductStatusBadge, getProductStatus } from "@/components/product-status-badge"
import { useIsMobile } from "@/components/ui/use-mobile"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"

interface POSProductBrowserProps {
  products: Product[]
  onAddToCart: (product: Product, quantity: number) => void
  searchQuery: string
  onSearchChange: (query: string) => void
}

export function POSProductBrowser({ products, onAddToCart, searchQuery, onSearchChange }: POSProductBrowserProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [priceRange, setPriceRange] = useState<string>("all")
  const [stockFilter, setStockFilter] = useState<string>("all")
  const [showFilters, setShowFilters] = useState(false)
  const isMobile = useIsMobile()

  const categories = Array.from(new Set(products.map((p) => p.category)))

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter

    const matchesPrice =
      priceRange === "all" ||
      (priceRange === "0-25" && product.price <= 25) ||
      (priceRange === "25-100" && product.price > 25 && product.price <= 100) ||
      (priceRange === "100+" && product.price > 100)

    const matchesStock =
      stockFilter === "all" ||
      (stockFilter === "in-stock" && product.quantity > product.minStock) ||
      (stockFilter === "low-stock" && product.quantity <= product.minStock && product.quantity > 0) ||
      (stockFilter === "out-of-stock" && product.quantity === 0)

    return matchesSearch && matchesCategory && matchesPrice && matchesStock
  })

  const handleQuantityChange = (productId: string, quantity: number) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, quantity),
    }))
  }

  const handleAddToCart = (product: Product) => {
    const quantity = quantities[product.id] || 1
    if (quantity <= product.quantity) {
      onAddToCart(product, quantity)
      setQuantities((prev) => ({
        ...prev,
        [product.id]: 1,
      }))
    }
  }

  const clearFilters = () => {
    setCategoryFilter("all")
    setPriceRange("all")
    setStockFilter("all")
    onSearchChange("")
    setShowFilters(false)
  }

  const hasActiveFilters = categoryFilter !== "all" || priceRange !== "all" || stockFilter !== "all" || searchQuery
  const activeFilterCount = [categoryFilter !== "all", priceRange !== "all", stockFilter !== "all", searchQuery].filter(
    Boolean,
  ).length

  const FilterContent = () => (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium">Category</label>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Price Range</label>
        <Select value={priceRange} onValueChange={setPriceRange}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="All Prices" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Prices</SelectItem>
            <SelectItem value="0-25">$0 - $25</SelectItem>
            <SelectItem value="25-100">$25 - $100</SelectItem>
            <SelectItem value="100+">$100+</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">Stock Status</label>
        <Select value={stockFilter} onValueChange={setStockFilter}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="All Stock" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Stock</SelectItem>
            <SelectItem value="in-stock">In Stock</SelectItem>
            <SelectItem value="low-stock">Low Stock</SelectItem>
            <SelectItem value="out-of-stock">Out of Stock</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {hasActiveFilters && (
        <Button variant="outline" onClick={clearFilters} className="w-full bg-transparent">
          <X className="h-4 w-4 mr-2" />
          Clear All Filters
        </Button>
      )}
    </div>
  )

  return (
    <div className="space-y-4">
      <div className="bg-muted/50 p-3 sm:p-4 rounded-lg space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search products, SKU, category..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10 h-11 sm:h-10 text-base sm:text-sm"
          />
        </div>

        {isMobile ? (
          <div className="flex items-center gap-2">
            <Sheet open={showFilters} onOpenChange={setShowFilters}>
              <SheetTrigger asChild>
                <Button variant="outline" className="flex-1 h-11 relative bg-transparent">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {activeFilterCount}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-[80vh]">
                <SheetHeader>
                  <SheetTitle>Filter Products</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterContent />
                </div>
              </SheetContent>
            </Sheet>

            {hasActiveFilters && (
              <Button variant="outline" size="sm" onClick={clearFilters} className="h-11 px-3 bg-transparent">
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[140px] h-9">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={priceRange} onValueChange={setPriceRange}>
              <SelectTrigger className="w-[120px] h-9">
                <SelectValue placeholder="Price" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prices</SelectItem>
                <SelectItem value="0-25">$0 - $25</SelectItem>
                <SelectItem value="25-100">$25 - $100</SelectItem>
                <SelectItem value="100+">$100+</SelectItem>
              </SelectContent>
            </Select>

            <Select value={stockFilter} onValueChange={setStockFilter}>
              <SelectTrigger className="w-[120px] h-9">
                <SelectValue placeholder="Stock" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stock</SelectItem>
                <SelectItem value="in-stock">In Stock</SelectItem>
                <SelectItem value="low-stock">Low Stock</SelectItem>
                <SelectItem value="out-of-stock">Out of Stock</SelectItem>
              </SelectContent>
            </Select>

            {hasActiveFilters && (
              <Button variant="outline" size="sm" onClick={clearFilters} className="h-9 bg-transparent">
                <X className="h-4 w-4 mr-1" />
                Clear
              </Button>
            )}
          </div>
        )}
      </div>

      <div
        className={`grid gap-4 sm:gap-6 ${
          isMobile ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
        }`}
      >
        {filteredProducts.map((product) => {
          const selectedQuantity = quantities[product.id] || 1
          const isOutOfStock = product.quantity === 0
          const hasInsufficientStock = selectedQuantity > product.quantity
          const productStatus = getProductStatus(product, 10)

          return (
            <Card
              key={product.id}
              className={`${
                isMobile ? "w-full h-[200px]" : "w-[180px] h-[180px] mx-auto"
              } relative overflow-hidden hover:shadow-md transition-shadow`}
            >
              <CardContent className={`${isMobile ? "p-3" : "p-3"} h-full flex flex-col`}>
                <div
                  className={`w-full ${isMobile ? "h-16" : "h-12"} bg-muted rounded flex items-center justify-center mb-2 relative`}
                >
                  {product.thumbnail ? (
                    <img
                      src={product.thumbnail || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-full object-cover rounded"
                    />
                  ) : (
                    <Package className={`${isMobile ? "h-6 w-6" : "h-4 w-4"} text-muted-foreground`} />
                  )}
                  <div className="absolute -top-1 -right-1">
                    <ProductStatusBadge product={product} lowStockThreshold={10} />
                  </div>
                </div>

                <div className="flex-1 space-y-1 min-h-0">
                  <h3
                    className={`font-semibold ${isMobile ? "text-xs" : "text-[11px]"} line-clamp-2 leading-tight ${
                      isMobile ? "h-[32px]" : "h-[22px]"
                    } overflow-hidden`}
                  >
                    {product.name}
                  </h3>
                  <p className={`${isMobile ? "text-sm" : "text-sm"} font-bold text-primary`}>
                    ${product.price.toFixed(2)}
                  </p>
                  <p className={`${isMobile ? "text-xs" : "text-[10px]"} text-muted-foreground`}>
                    Stock: {product.quantity}
                  </p>
                </div>

                <div className="mt-2">
                  <div className="flex items-center gap-1">
                    <Input
                      type="number"
                      min="1"
                      max={product.quantity}
                      value={selectedQuantity}
                      onChange={(e) => handleQuantityChange(product.id, Number.parseInt(e.target.value) || 1)}
                      className={`${isMobile ? "w-12 h-8 text-xs" : "w-10 h-7 text-[10px]"} p-1 text-center`}
                      disabled={isOutOfStock}
                    />
                    <Button
                      onClick={() => handleAddToCart(product)}
                      disabled={isOutOfStock || hasInsufficientStock}
                      size="sm"
                      className={`flex-1 ${isMobile ? "h-8 text-xs" : "h-7 text-[10px]"} px-2`}
                    >
                      <Plus className={`${isMobile ? "h-3 w-3 mr-1" : "h-3 w-3 mr-1"}`} />
                      Add
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-8">
          <Package className={`${isMobile ? "h-12 w-12" : "h-8 w-8"} mx-auto mb-2 text-muted-foreground`} />
          <p className={`${isMobile ? "text-base" : "text-sm"} font-medium`}>No products found</p>
          <p className={`${isMobile ? "text-sm" : "text-sm"} text-muted-foreground`}>
            Try adjusting your search or filters
          </p>
          {hasActiveFilters && (
            <Button
              variant="outline"
              size={isMobile ? "default" : "sm"}
              onClick={clearFilters}
              className={`mt-3 ${isMobile ? "h-11" : ""} bg-transparent`}
            >
              Clear all filters
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
