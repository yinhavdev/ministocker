"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import type { Product } from "@/types/product"
import { Edit, Trash2, Search, Filter, ChevronDown, X, Package } from "lucide-react"
import { ProductFormModal } from "@/components/product-form-modal"
import { ProductStatusBadge } from "@/components/product-status-badge"
import { useIsMobile } from "@/components/ui/use-mobile"

interface ProductTableProps {
  products: Product[]
  onEdit: (product: Product) => void
  onDelete: (id: string) => void
  searchQuery: string
  onSearchChange: (query: string) => void
}

export function ProductTable({ products, onEdit, onDelete, searchQuery, onSearchChange }: ProductTableProps) {
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false)
  const isMobile = useIsMobile()

  // Advanced filter states
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [supplierFilter, setSupplierFilter] = useState<string>("all")
  const [priceRangeFilter, setPriceRangeFilter] = useState<string>("all")
  const [stockFilter, setStockFilter] = useState<string>("all")
  const [minPrice, setMinPrice] = useState<string>("")
  const [maxPrice, setMaxPrice] = useState<string>("")

  // Get unique values for filters
  const categories = Array.from(new Set(products.map((p) => p.category))).sort()
  const suppliers = Array.from(new Set(products.map((p) => p.supplier))).sort()

  // Apply all filters
  const filteredProducts = products.filter((product) => {
    // Search filter
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.supplier.toLowerCase().includes(searchQuery.toLowerCase())

    // Category filter
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter

    // Supplier filter
    const matchesSupplier = supplierFilter === "all" || product.supplier === supplierFilter

    // Price range filter
    let matchesPrice = true
    if (priceRangeFilter === "0-25") {
      matchesPrice = product.price <= 25
    } else if (priceRangeFilter === "25-100") {
      matchesPrice = product.price > 25 && product.price <= 100
    } else if (priceRangeFilter === "100-500") {
      matchesPrice = product.price > 100 && product.price <= 500
    } else if (priceRangeFilter === "500+") {
      matchesPrice = product.price > 500
    } else if (priceRangeFilter === "custom") {
      const min = minPrice ? Number.parseFloat(minPrice) : 0
      const max = maxPrice ? Number.parseFloat(maxPrice) : Number.POSITIVE_INFINITY
      matchesPrice = product.price >= min && product.price <= max
    }

    // Stock filter
    let matchesStock = true
    if (stockFilter === "in-stock") {
      matchesStock = product.quantity > product.minStock
    } else if (stockFilter === "low-stock") {
      matchesStock = product.quantity <= product.minStock && product.quantity > 0
    } else if (stockFilter === "out-of-stock") {
      matchesStock = product.quantity === 0
    } else if (stockFilter === "overstocked") {
      matchesStock = product.quantity > product.minStock * 3
    }

    return matchesSearch && matchesCategory && matchesSupplier && matchesPrice && matchesStock
  })

  const clearAllFilters = () => {
    setCategoryFilter("all")
    setSupplierFilter("all")
    setPriceRangeFilter("all")
    setStockFilter("all")
    setMinPrice("")
    setMaxPrice("")
    onSearchChange("")
  }

  const hasActiveFilters =
    categoryFilter !== "all" ||
    supplierFilter !== "all" ||
    priceRangeFilter !== "all" ||
    stockFilter !== "all" ||
    searchQuery ||
    minPrice ||
    maxPrice

  const MobileProductCard = ({ product }: { product: Product }) => (
    <Card className="mb-3">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 bg-muted rounded flex items-center justify-center flex-shrink-0">
            {product.thumbnail ? (
              <img
                src={product.thumbnail || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover rounded"
              />
            ) : (
              <Package className="h-5 w-5 text-muted-foreground" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold text-sm line-clamp-1">{product.name}</h3>
              <ProductStatusBadge product={product} lowStockThreshold={10} />
            </div>

            <div className="space-y-1 text-xs text-muted-foreground">
              <div className="flex justify-between">
                <span>SKU:</span>
                <span className="font-medium">{product.sku}</span>
              </div>
              <div className="flex justify-between">
                <span>Category:</span>
                <span>{product.category}</span>
              </div>
              <div className="flex justify-between">
                <span>Price:</span>
                <span className="font-semibold text-primary">${product.price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Stock:</span>
                <span>{product.quantity}</span>
              </div>
              <div className="flex justify-between">
                <span>Supplier:</span>
                <span>{product.supplier}</span>
              </div>
            </div>

            <div className="flex gap-2 mt-3">
              <ProductFormModal
                product={product}
                onSubmit={(data) => onEdit(product)}
                isEdit={true}
                trigger={
                  <Button variant="outline" size="sm" className="flex-1 h-8 text-xs bg-transparent">
                    <Edit className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                }
              />
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" size="sm" className="flex-1 h-8 text-xs bg-transparent">
                    <Trash2 className="h-3 w-3 mr-1" />
                    Delete
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete Product</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to delete "{product.name}"? This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => onDelete(product.id)}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-4">
      {/* Search and Filter Controls */}
      <div className="space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder={
                isMobile ? "Search products..." : "Search products by name, SKU, category, supplier, or description..."
              }
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className={`pl-10 ${isMobile ? "h-11 text-base" : ""}`}
            />
          </div>
          <Collapsible open={showAdvancedFilters} onOpenChange={setShowAdvancedFilters}>
            <CollapsibleTrigger asChild>
              <Button variant="outline" className={`gap-2 bg-transparent ${isMobile ? "h-11 px-3" : ""}`}>
                <Filter className="h-4 w-4" />
                {isMobile ? "Filter" : "Advanced Filters"}
                <ChevronDown className={`h-4 w-4 transition-transform ${showAdvancedFilters ? "rotate-180" : ""}`} />
              </Button>
            </CollapsibleTrigger>
          </Collapsible>
        </div>

        <Collapsible open={showAdvancedFilters} onOpenChange={setShowAdvancedFilters}>
          <CollapsibleContent>
            <Card>
              <CardContent className={`${isMobile ? "p-3" : "p-4"} space-y-4`}>
                <div className={`grid ${isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"} gap-4`}>
                  {/* Category Filter */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Category</label>
                    <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                      <SelectTrigger className={isMobile ? "h-11" : ""}>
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

                  {/* Supplier Filter */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Supplier</label>
                    <Select value={supplierFilter} onValueChange={setSupplierFilter}>
                      <SelectTrigger className={isMobile ? "h-11" : ""}>
                        <SelectValue placeholder="All Suppliers" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Suppliers</SelectItem>
                        {suppliers.map((supplier) => (
                          <SelectItem key={supplier} value={supplier}>
                            {supplier}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Price Range Filter */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Price Range</label>
                    <Select value={priceRangeFilter} onValueChange={setPriceRangeFilter}>
                      <SelectTrigger className={isMobile ? "h-11" : ""}>
                        <SelectValue placeholder="All Prices" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Prices</SelectItem>
                        <SelectItem value="0-25">$0 - $25</SelectItem>
                        <SelectItem value="25-100">$25 - $100</SelectItem>
                        <SelectItem value="100-500">$100 - $500</SelectItem>
                        <SelectItem value="500+">$500+</SelectItem>
                        <SelectItem value="custom">Custom Range</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Stock Status Filter */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Stock Status</label>
                    <Select value={stockFilter} onValueChange={setStockFilter}>
                      <SelectTrigger className={isMobile ? "h-11" : ""}>
                        <SelectValue placeholder="All Stock" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Stock Levels</SelectItem>
                        <SelectItem value="in-stock">In Stock</SelectItem>
                        <SelectItem value="low-stock">Low Stock</SelectItem>
                        <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                        <SelectItem value="overstocked">Overstocked</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Custom Price Range */}
                {priceRangeFilter === "custom" && (
                  <div className={`flex gap-2 items-center ${isMobile ? "flex-col" : ""}`}>
                    <Input
                      type="number"
                      placeholder="Min Price"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className={`${isMobile ? "w-full h-11" : "w-32"}`}
                    />
                    <span className="text-muted-foreground">to</span>
                    <Input
                      type="number"
                      placeholder="Max Price"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className={`${isMobile ? "w-full h-11" : "w-32"}`}
                    />
                  </div>
                )}

                {/* Clear Filters */}
                {hasActiveFilters && (
                  <div className={`flex ${isMobile ? "flex-col gap-2" : "justify-between items-center"} pt-2 border-t`}>
                    <span className="text-sm text-muted-foreground">
                      {filteredProducts.length} of {products.length} products shown
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={clearAllFilters}
                      className={isMobile ? "w-full h-11" : ""}
                    >
                      <X className="h-4 w-4 mr-2" />
                      Clear All Filters
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </CollapsibleContent>
        </Collapsible>
      </div>

      {/* Results Summary */}
      {hasActiveFilters && (
        <div className="text-sm text-muted-foreground">
          Showing {filteredProducts.length} of {products.length} products
        </div>
      )}

      {/* Products Display */}
      {isMobile ? (
        <div className="space-y-3">
          {filteredProducts.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <p className="font-medium text-base">No products found</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {hasActiveFilters ? "Try adjusting your search or filters" : "No products available"}
                </p>
                {hasActiveFilters && (
                  <Button variant="outline" size="sm" onClick={clearAllFilters} className="mt-3 h-11 bg-transparent">
                    Clear all filters
                  </Button>
                )}
              </CardContent>
            </Card>
          ) : (
            filteredProducts.map((product) => <MobileProductCard key={product.id} product={product} />)
          )}
        </div>
      ) : (
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[60px]">Image</TableHead>
                <TableHead className="min-w-[150px]">Name</TableHead>
                <TableHead className="min-w-[100px]">SKU</TableHead>
                <TableHead className="min-w-[120px]">Category</TableHead>
                <TableHead className="min-w-[80px]">Price</TableHead>
                <TableHead className="min-w-[80px]">Quantity</TableHead>
                <TableHead className="min-w-[100px]">Status</TableHead>
                <TableHead className="min-w-[120px]">Supplier</TableHead>
                <TableHead className="text-right min-w-[120px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-8">
                    <Package className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="font-medium">No products found</p>
                    <p className="text-sm text-muted-foreground">
                      {hasActiveFilters ? "Try adjusting your search or filters" : "No products available"}
                    </p>
                    {hasActiveFilters && (
                      <Button variant="outline" size="sm" onClick={clearAllFilters} className="mt-2 bg-transparent">
                        Clear all filters
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ) : (
                filteredProducts.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="w-10 h-10 bg-muted rounded flex items-center justify-center">
                        {product.thumbnail ? (
                          <img
                            src={product.thumbnail || "/placeholder.svg"}
                            alt={product.name}
                            className="w-full h-full object-cover rounded"
                          />
                        ) : (
                          <Package className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>{product.sku}</TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell>${product.price.toFixed(2)}</TableCell>
                    <TableCell>{product.quantity}</TableCell>
                    <TableCell>
                      <ProductStatusBadge product={product} lowStockThreshold={10} />
                    </TableCell>
                    <TableCell>{product.supplier}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <ProductFormModal
                          product={product}
                          onSubmit={(data) => onEdit(product)}
                          isEdit={true}
                          trigger={
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4" />
                            </Button>
                          }
                        />
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Product</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete "{product.name}"? This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => onDelete(product.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  )
}
