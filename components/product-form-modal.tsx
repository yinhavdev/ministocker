"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import type { Product } from "@/types/product"
import { Plus, Edit, Upload, X, ImageIcon } from "lucide-react"
import { useIsMobile } from "@/components/ui/use-mobile"

interface ProductFormModalProps {
  product?: Product
  onSubmit: (productData: Omit<Product, "id" | "createdAt" | "updatedAt">) => void
  trigger?: React.ReactNode
  isEdit?: boolean
}

export function ProductFormModal({ product, onSubmit, trigger, isEdit = false }: ProductFormModalProps) {
  const [open, setOpen] = useState(false)
  const isMobile = useIsMobile()
  const [formData, setFormData] = useState({
    name: product?.name || "",
    description: product?.description || "",
    category: product?.category || "",
    price: product?.price || 0,
    quantity: product?.quantity || 0,
    sku: product?.sku || "",
    supplier: product?.supplier || "",
    minStock: product?.minStock || 0,
    thumbnail: product?.thumbnail || "",
    images: product?.images || [],
  })

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, isThumb = false) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const imageUrl = event.target?.result as string
        if (isThumb) {
          setFormData((prev) => ({ ...prev, thumbnail: imageUrl }))
        } else {
          setFormData((prev) => ({
            ...prev,
            images: [...prev.images, imageUrl],
          }))
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }))
  }

  const removeThumbnail = () => {
    setFormData((prev) => ({ ...prev, thumbnail: "" }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    setOpen(false)
    // Reset form if adding new product
    if (!product) {
      setFormData({
        name: "",
        description: "",
        category: "",
        price: 0,
        quantity: 0,
        sku: "",
        supplier: "",
        minStock: 0,
        thumbnail: "",
        images: [],
      })
    }
  }

  const handleChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const defaultTrigger = (
    <Button className="gap-2">
      {isEdit ? <Edit className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
      {isEdit ? "Edit" : "Add Product"}
    </Button>
  )

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger || defaultTrigger}</DialogTrigger>
      <DialogContent
        className={`${isMobile ? "max-w-[95vw] max-h-[95vh] p-4" : "max-w-4xl max-h-[90vh]"}`}
        overflow-y-auto
      >
        <DialogHeader>
          <DialogTitle className={isMobile ? "text-lg" : ""}>
            {product ? "Edit Product" : "Add New Product"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className={`space-y-${isMobile ? "4" : "6"}`}>
          <div className={`grid ${isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"} gap-4`}>
            <div className="space-y-2">
              <Label htmlFor="name">Product Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                required
                className={isMobile ? "h-11 text-base" : ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sku">SKU</Label>
              <Input
                id="sku"
                value={formData.sku}
                onChange={(e) => handleChange("sku", e.target.value)}
                required
                className={isMobile ? "h-11 text-base" : ""}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              rows={3}
              className={isMobile ? "text-base" : ""}
            />
          </div>

          <div className={`grid ${isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"} gap-4`}>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                value={formData.category}
                onChange={(e) => handleChange("category", e.target.value)}
                required
                className={isMobile ? "h-11 text-base" : ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="supplier">Supplier</Label>
              <Input
                id="supplier"
                value={formData.supplier}
                onChange={(e) => handleChange("supplier", e.target.value)}
                required
                className={isMobile ? "h-11 text-base" : ""}
              />
            </div>
          </div>

          <div className={`grid ${isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-3"} gap-4`}>
            <div className="space-y-2">
              <Label htmlFor="price">Price ($)</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => handleChange("price", Number.parseFloat(e.target.value) || 0)}
                required
                className={isMobile ? "h-11 text-base" : ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                min="0"
                value={formData.quantity}
                onChange={(e) => handleChange("quantity", Number.parseInt(e.target.value) || 0)}
                required
                className={isMobile ? "h-11 text-base" : ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="minStock">Min Stock</Label>
              <Input
                id="minStock"
                type="number"
                min="0"
                value={formData.minStock}
                onChange={(e) => handleChange("minStock", Number.parseInt(e.target.value) || 0)}
                required
                className={isMobile ? "h-11 text-base" : ""}
              />
            </div>
          </div>

          <div className="space-y-4">
            <Label>Product Images</Label>

            {/* Thumbnail Upload */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Thumbnail Image</Label>
              <div className={`flex items-center gap-4 ${isMobile ? "flex-col items-start" : ""}`}>
                {formData.thumbnail ? (
                  <div className="relative">
                    <img
                      src={formData.thumbnail || "/placeholder.svg"}
                      alt="Thumbnail"
                      className={`${isMobile ? "w-24 h-24" : "w-20 h-20"} object-cover rounded border`}
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      className="absolute -top-2 -right-2 h-6 w-6 p-0"
                      onClick={removeThumbnail}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ) : (
                  <div
                    className={`${isMobile ? "w-24 h-24" : "w-20 h-20"} border-2 border-dashed border-muted-foreground/25 rounded flex items-center justify-center`}
                  >
                    <ImageIcon className={`${isMobile ? "h-10 w-10" : "h-8 w-8"} text-muted-foreground`} />
                  </div>
                )}
                <div className={isMobile ? "w-full" : ""}>
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, true)}
                    className="hidden"
                    id="thumbnail-upload"
                  />
                  <Label htmlFor="thumbnail-upload" className="cursor-pointer">
                    <Button type="button" variant="outline" size="sm" asChild className={isMobile ? "w-full h-11" : ""}>
                      <span>
                        <Upload className="h-4 w-4 mr-2" />
                        Upload Thumbnail
                      </span>
                    </Button>
                  </Label>
                </div>
              </div>
            </div>

            {/* Additional Images */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Additional Images</Label>
              <div className={`grid ${isMobile ? "grid-cols-3" : "grid-cols-4"} gap-2`}>
                {formData.images.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`Product ${index + 1}`}
                      className={`w-full ${isMobile ? "h-24" : "h-20"} object-cover rounded border`}
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      className="absolute -top-2 -right-2 h-6 w-6 p-0"
                      onClick={() => removeImage(index)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
                {formData.images.length < 5 && (
                  <div>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, false)}
                      className="hidden"
                      id="additional-upload"
                    />
                    <Label htmlFor="additional-upload" className="cursor-pointer">
                      <Card
                        className={`w-full ${isMobile ? "h-24" : "h-20"} border-2 border-dashed border-muted-foreground/25 hover:border-muted-foreground/50 transition-colors`}
                      >
                        <CardContent className="flex items-center justify-center h-full p-2">
                          <div className="text-center">
                            <Plus
                              className={`${isMobile ? "h-8 w-8" : "h-6 w-6"} mx-auto mb-1 text-muted-foreground`}
                            />
                            <span className={`${isMobile ? "text-xs" : "text-xs"} text-muted-foreground`}>
                              Add Image
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    </Label>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className={`flex gap-2 pt-4 ${isMobile ? "flex-col" : ""}`}>
            <Button type="submit" className={`${isMobile ? "w-full h-11" : "flex-1"}`}>
              {product ? "Update Product" : "Add Product"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className={isMobile ? "w-full h-11" : ""}
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
