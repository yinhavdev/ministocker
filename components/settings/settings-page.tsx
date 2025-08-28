"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { useColorSettings } from "@/hooks/use-color-settings"
import {
  Building2,
  DollarSign,
  Bell,
  Palette,
  Shield,
  Download,
  Upload,
  Truck,
  CreditCard,
  AlertTriangle,
  Globe,
  Mail,
  Phone,
  Clock,
  MapPin,
  Barcode,
  Package,
  Printer,
  Smartphone,
  Database,
  Settings,
  FileText,
  Target,
  Percent,
  Gift,
  Cloud,
  Volume2,
  Save,
  RotateCcw,
  CheckCircle,
  XCircle,
} from "lucide-react"

interface SettingsData {
  // Company Settings
  companyName: string
  companyAddress: string
  companyPhone: string
  companyEmail: string
  companyWebsite: string
  companyLogo: string
  businessHours: {
    monday: { open: string; close: string; closed: boolean }
    tuesday: { open: string; close: string; closed: boolean }
    wednesday: { open: string; close: string; closed: boolean }
    thursday: { open: string; close: string; closed: boolean }
    friday: { open: string; close: string; closed: boolean }
    saturday: { open: string; close: string; closed: boolean }
    sunday: { open: string; close: string; closed: boolean }
  }
  multipleLocations: boolean
  defaultLocation: string

  // Financial Settings
  currency: string
  taxRate: number
  defaultDeliveryPrice: number
  enableDiscountRules: boolean
  maxDiscountPercent: number
  enablePricingTiers: boolean
  profitMarginAlert: number
  roundPrices: boolean
  showProfitMargins: boolean

  // Inventory Settings
  lowStockThreshold: number
  autoReorderEnabled: boolean
  autoReorderQuantity: number
  enableBarcodeScanning: boolean
  trackSerialNumbers: boolean
  enableBatchTracking: boolean
  defaultSupplier: string
  enableCategoryManagement: boolean
  stockValuationMethod: string
  enableExpiryTracking: boolean

  // POS Settings
  enableDelivery: boolean
  paymentMethods: string[]
  receiptFooter: string
  enableCustomerDisplay: boolean
  enableLoyaltyProgram: boolean
  loyaltyPointsRate: number
  enableTipping: boolean
  defaultTipPercent: number
  enableQuickSale: boolean
  enableOfflineMode: boolean
  receiptPrinter: string
  enableSoundEffects: boolean

  // Notification Settings
  emailNotifications: boolean
  smsNotifications: boolean
  pushNotifications: boolean
  lowStockAlerts: boolean
  overdueInvoiceAlerts: boolean
  dailySalesReport: boolean
  weeklyInventoryReport: boolean
  customerBirthdayAlerts: boolean
  supplierPaymentReminders: boolean
  systemMaintenanceAlerts: boolean

  // Display Settings
  theme: string
  language: string
  dateFormat: string
  timeFormat: string
  numberFormat: string
  dashboardLayout: string
  enableAnimations: boolean
  compactMode: boolean

  // Security Settings
  sessionTimeout: number
  requirePasswordChange: boolean
  enableTwoFactor: boolean
  enableAuditLog: boolean
  enableUserPermissions: boolean
  enableIPRestriction: boolean
  allowedIPs: string[]
  enableDataEncryption: boolean
  backupFrequency: string
  enableAutoBackup: boolean

  // Integration Settings
  enableCloudSync: boolean
  enableAPIAccess: boolean
  webhookURL: string
  enableEmailIntegration: boolean
  emailProvider: string
  enableSMSIntegration: boolean
  smsProvider: string
  enableAccountingIntegration: boolean
  accountingSoftware: string

  // System Settings
  enableDebugMode: boolean
  logLevel: string
  cacheSize: number
  enablePerformanceMonitoring: boolean
  enableErrorReporting: boolean
  dataRetentionDays: number
  enableMaintenanceMode: boolean
}

const defaultSettings: SettingsData = {
  companyName: "Your Company Name",
  companyAddress: "123 Business Street, City, State 12345",
  companyPhone: "+1 (555) 123-4567",
  companyEmail: "info@yourcompany.com",
  companyWebsite: "www.yourcompany.com",
  companyLogo: "",
  businessHours: {
    monday: { open: "09:00", close: "17:00", closed: false },
    tuesday: { open: "09:00", close: "17:00", closed: false },
    wednesday: { open: "09:00", close: "17:00", closed: false },
    thursday: { open: "09:00", close: "17:00", closed: false },
    friday: { open: "09:00", close: "17:00", closed: false },
    saturday: { open: "10:00", close: "16:00", closed: false },
    sunday: { open: "12:00", close: "16:00", closed: true },
  },
  multipleLocations: false,
  defaultLocation: "Main Store",
  currency: "USD",
  taxRate: 8.0,
  defaultDeliveryPrice: 5.99,
  enableDiscountRules: true,
  maxDiscountPercent: 50,
  enablePricingTiers: false,
  profitMarginAlert: 20,
  roundPrices: true,
  showProfitMargins: false,
  lowStockThreshold: 10,
  autoReorderEnabled: false,
  autoReorderQuantity: 50,
  enableBarcodeScanning: true,
  trackSerialNumbers: false,
  enableBatchTracking: false,
  defaultSupplier: "",
  enableCategoryManagement: true,
  stockValuationMethod: "FIFO",
  enableExpiryTracking: false,
  enableDelivery: true,
  paymentMethods: ["cash", "card", "digital"],
  receiptFooter: "Thank you for your business!",
  enableCustomerDisplay: false,
  enableLoyaltyProgram: false,
  loyaltyPointsRate: 1,
  enableTipping: false,
  defaultTipPercent: 15,
  enableQuickSale: true,
  enableOfflineMode: false,
  receiptPrinter: "default",
  enableSoundEffects: true,
  emailNotifications: true,
  smsNotifications: false,
  pushNotifications: true,
  lowStockAlerts: true,
  overdueInvoiceAlerts: true,
  dailySalesReport: false,
  weeklyInventoryReport: false,
  customerBirthdayAlerts: false,
  supplierPaymentReminders: false,
  systemMaintenanceAlerts: true,
  theme: "system",
  language: "en",
  dateFormat: "MM/DD/YYYY",
  timeFormat: "12h",
  numberFormat: "1,234.56",
  dashboardLayout: "default",
  enableAnimations: true,
  compactMode: false,
  sessionTimeout: 30,
  requirePasswordChange: false,
  enableTwoFactor: false,
  enableAuditLog: true,
  enableUserPermissions: false,
  enableIPRestriction: false,
  allowedIPs: [],
  enableDataEncryption: true,
  backupFrequency: "daily",
  enableAutoBackup: true,
  enableCloudSync: false,
  enableAPIAccess: false,
  webhookURL: "",
  enableEmailIntegration: false,
  emailProvider: "smtp",
  enableSMSIntegration: false,
  smsProvider: "twilio",
  enableAccountingIntegration: false,
  accountingSoftware: "quickbooks",
  enableDebugMode: false,
  logLevel: "info",
  cacheSize: 100,
  enablePerformanceMonitoring: false,
  enableErrorReporting: true,
  dataRetentionDays: 365,
  enableMaintenanceMode: false,
}

export function SettingsPage() {
  const [settings, setSettings] = useState<SettingsData>(defaultSettings)
  const [hasChanges, setHasChanges] = useState(false)
  const { colors, updateColor, resetColors } = useColorSettings()

  const updateSetting = <K extends keyof SettingsData>(key: K, value: SettingsData[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
    setHasChanges(true)
  }

  const updateBusinessHours = (day: keyof SettingsData["businessHours"], field: string, value: string | boolean) => {
    setSettings((prev) => ({
      ...prev,
      businessHours: {
        ...prev.businessHours,
        [day]: {
          ...prev.businessHours[day],
          [field]: value,
        },
      },
    }))
    setHasChanges(true)
  }

  const handleSave = () => {
    localStorage.setItem("stockManagerSettings", JSON.stringify(settings))
    setHasChanges(false)
    console.log("Settings saved:", settings)
  }

  const handleReset = () => {
    setSettings(defaultSettings)
    setHasChanges(true)
  }

  const handleExportData = () => {
    const data = {
      settings,
      exportDate: new Date().toISOString(),
      version: "1.0",
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "stock-manager-settings.json"
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string)
          if (data.settings) {
            setSettings({ ...defaultSettings, ...data.settings })
            setHasChanges(true)
          }
        } catch (error) {
          console.error("Error importing settings:", error)
        }
      }
      reader.readAsText(file)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Settings</h2>
          <p className="text-muted-foreground">Configure your stock manager system</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleReset} disabled={!hasChanges}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button onClick={handleSave} disabled={!hasChanges}>
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      <Tabs defaultValue="company" className="space-y-6">
        <TabsList className="grid w-full grid-cols-9">
          <TabsTrigger value="company">Company</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="pos">POS</TabsTrigger>
          <TabsTrigger value="notifications">Alerts</TabsTrigger>
          <TabsTrigger value="display">Display</TabsTrigger>
          <TabsTrigger value="colors">Colors</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        {/* Company Settings */}
        <TabsContent value="company">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Company Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={settings.companyName}
                      onChange={(e) => updateSetting("companyName", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="companyWebsite">Website</Label>
                    <Input
                      id="companyWebsite"
                      value={settings.companyWebsite}
                      onChange={(e) => updateSetting("companyWebsite", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="companyAddress">Address</Label>
                  <Textarea
                    id="companyAddress"
                    value={settings.companyAddress}
                    onChange={(e) => updateSetting("companyAddress", e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="companyPhone" className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      Phone
                    </Label>
                    <Input
                      id="companyPhone"
                      value={settings.companyPhone}
                      onChange={(e) => updateSetting("companyPhone", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="companyEmail" className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      Email
                    </Label>
                    <Input
                      id="companyEmail"
                      type="email"
                      value={settings.companyEmail}
                      onChange={(e) => updateSetting("companyEmail", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="companyLogo">Company Logo URL</Label>
                  <Input
                    id="companyLogo"
                    value={settings.companyLogo}
                    onChange={(e) => updateSetting("companyLogo", e.target.value)}
                    placeholder="https://example.com/logo.png"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Business Hours
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(settings.businessHours).map(([day, hours]) => (
                  <div key={day} className="flex items-center gap-4">
                    <div className="w-20 capitalize font-medium">{day}</div>
                    <Switch
                      checked={!hours.closed}
                      onCheckedChange={(checked) =>
                        updateBusinessHours(day as keyof SettingsData["businessHours"], "closed", !checked)
                      }
                    />
                    {!hours.closed && (
                      <>
                        <Input
                          type="time"
                          value={hours.open}
                          onChange={(e) =>
                            updateBusinessHours(day as keyof SettingsData["businessHours"], "open", e.target.value)
                          }
                          className="w-32"
                        />
                        <span>to</span>
                        <Input
                          type="time"
                          value={hours.close}
                          onChange={(e) =>
                            updateBusinessHours(day as keyof SettingsData["businessHours"], "close", e.target.value)
                          }
                          className="w-32"
                        />
                      </>
                    )}
                    {hours.closed && <span className="text-muted-foreground">Closed</span>}
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Locations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Multiple Locations</Label>
                    <p className="text-sm text-muted-foreground">Enable multi-location inventory management</p>
                  </div>
                  <Switch
                    checked={settings.multipleLocations}
                    onCheckedChange={(checked) => updateSetting("multipleLocations", checked)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="defaultLocation">Default Location</Label>
                  <Input
                    id="defaultLocation"
                    value={settings.defaultLocation}
                    onChange={(e) => updateSetting("defaultLocation", e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Financial Settings */}
        <TabsContent value="financial">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Basic Financial Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="currency">Currency</Label>
                    <Select value={settings.currency} onValueChange={(value) => updateSetting("currency", value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD ($)</SelectItem>
                        <SelectItem value="EUR">EUR (€)</SelectItem>
                        <SelectItem value="GBP">GBP (£)</SelectItem>
                        <SelectItem value="JPY">JPY (¥)</SelectItem>
                        <SelectItem value="CAD">CAD (C$)</SelectItem>
                        <SelectItem value="AUD">AUD (A$)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="taxRate">Tax Rate (%)</Label>
                    <Input
                      id="taxRate"
                      type="number"
                      min="0"
                      max="100"
                      step="0.1"
                      value={settings.taxRate}
                      onChange={(e) => updateSetting("taxRate", Number.parseFloat(e.target.value) || 0)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="defaultDeliveryPrice">Default Delivery Price</Label>
                    <Input
                      id="defaultDeliveryPrice"
                      type="number"
                      min="0"
                      step="0.01"
                      value={settings.defaultDeliveryPrice}
                      onChange={(e) => updateSetting("defaultDeliveryPrice", Number.parseFloat(e.target.value) || 0)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Round Prices</Label>
                      <p className="text-sm text-muted-foreground">Automatically round prices to nearest cent</p>
                    </div>
                    <Switch
                      checked={settings.roundPrices}
                      onCheckedChange={(checked) => updateSetting("roundPrices", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Show Profit Margins</Label>
                      <p className="text-sm text-muted-foreground">Display profit margins in product views</p>
                    </div>
                    <Switch
                      checked={settings.showProfitMargins}
                      onCheckedChange={(checked) => updateSetting("showProfitMargins", checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Percent className="h-5 w-5" />
                  Discounts & Pricing
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Enable Discount Rules</Label>
                    <p className="text-sm text-muted-foreground">Allow custom discount rules and promotions</p>
                  </div>
                  <Switch
                    checked={settings.enableDiscountRules}
                    onCheckedChange={(checked) => updateSetting("enableDiscountRules", checked)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="maxDiscountPercent">Maximum Discount Percentage</Label>
                  <div className="flex items-center gap-4">
                    <Slider
                      value={[settings.maxDiscountPercent]}
                      onValueChange={(value) => updateSetting("maxDiscountPercent", value[0])}
                      max={100}
                      step={5}
                      className="flex-1"
                    />
                    <span className="w-12 text-sm font-medium">{settings.maxDiscountPercent}%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Enable Pricing Tiers</Label>
                    <p className="text-sm text-muted-foreground">Different prices for different customer types</p>
                  </div>
                  <Switch
                    checked={settings.enablePricingTiers}
                    onCheckedChange={(checked) => updateSetting("enablePricingTiers", checked)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="profitMarginAlert">Profit Margin Alert (%)</Label>
                  <Input
                    id="profitMarginAlert"
                    type="number"
                    min="0"
                    max="100"
                    value={settings.profitMarginAlert}
                    onChange={(e) => updateSetting("profitMarginAlert", Number.parseInt(e.target.value) || 0)}
                  />
                  <p className="text-sm text-muted-foreground">Alert when profit margin falls below this percentage</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Inventory Settings */}
        <TabsContent value="inventory">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="h-5 w-5" />
                  Stock Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="lowStockThreshold">Low Stock Threshold</Label>
                    <Input
                      id="lowStockThreshold"
                      type="number"
                      min="1"
                      value={settings.lowStockThreshold}
                      onChange={(e) => updateSetting("lowStockThreshold", Number.parseInt(e.target.value) || 1)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="autoReorderQuantity">Auto Reorder Quantity</Label>
                    <Input
                      id="autoReorderQuantity"
                      type="number"
                      min="1"
                      value={settings.autoReorderQuantity}
                      onChange={(e) => updateSetting("autoReorderQuantity", Number.parseInt(e.target.value) || 1)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="stockValuationMethod">Stock Valuation Method</Label>
                  <Select
                    value={settings.stockValuationMethod}
                    onValueChange={(value) => updateSetting("stockValuationMethod", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="FIFO">FIFO (First In, First Out)</SelectItem>
                      <SelectItem value="LIFO">LIFO (Last In, First Out)</SelectItem>
                      <SelectItem value="AVERAGE">Weighted Average</SelectItem>
                      <SelectItem value="SPECIFIC">Specific Identification</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="defaultSupplier">Default Supplier</Label>
                  <Input
                    id="defaultSupplier"
                    value={settings.defaultSupplier}
                    onChange={(e) => updateSetting("defaultSupplier", e.target.value)}
                    placeholder="Enter default supplier name"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Enable Auto Reorder</Label>
                    <p className="text-sm text-muted-foreground">
                      Automatically create reorder alerts when stock is low
                    </p>
                  </div>
                  <Switch
                    checked={settings.autoReorderEnabled}
                    onCheckedChange={(checked) => updateSetting("autoReorderEnabled", checked)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Barcode className="h-5 w-5" />
                  Advanced Tracking
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Barcode Scanning</Label>
                      <p className="text-sm text-muted-foreground">Enable barcode scanner support</p>
                    </div>
                    <Switch
                      checked={settings.enableBarcodeScanning}
                      onCheckedChange={(checked) => updateSetting("enableBarcodeScanning", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Serial Number Tracking</Label>
                      <p className="text-sm text-muted-foreground">Track individual item serial numbers</p>
                    </div>
                    <Switch
                      checked={settings.trackSerialNumbers}
                      onCheckedChange={(checked) => updateSetting("trackSerialNumbers", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Batch Tracking</Label>
                      <p className="text-sm text-muted-foreground">Track products by batch/lot numbers</p>
                    </div>
                    <Switch
                      checked={settings.enableBatchTracking}
                      onCheckedChange={(checked) => updateSetting("enableBatchTracking", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Expiry Date Tracking</Label>
                      <p className="text-sm text-muted-foreground">Track product expiration dates</p>
                    </div>
                    <Switch
                      checked={settings.enableExpiryTracking}
                      onCheckedChange={(checked) => updateSetting("enableExpiryTracking", checked)}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Category Management</Label>
                    <p className="text-sm text-muted-foreground">Enable advanced product categorization</p>
                  </div>
                  <Switch
                    checked={settings.enableCategoryManagement}
                    onCheckedChange={(checked) => updateSetting("enableCategoryManagement", checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* POS Settings */}
        <TabsContent value="pos">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment & Checkout
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Payment Methods</Label>
                  <div className="flex flex-wrap gap-2">
                    {["cash", "card", "digital", "check", "bank_transfer", "crypto", "gift_card"].map((method) => (
                      <Badge
                        key={method}
                        variant={settings.paymentMethods.includes(method) ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => {
                          const methods = settings.paymentMethods.includes(method)
                            ? settings.paymentMethods.filter((m) => m !== method)
                            : [...settings.paymentMethods, method]
                          updateSetting("paymentMethods", methods)
                        }}
                      >
                        {method.replace("_", " ").toUpperCase()}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Enable Tipping</Label>
                      <p className="text-sm text-muted-foreground">Allow customers to add tips</p>
                    </div>
                    <Switch
                      checked={settings.enableTipping}
                      onCheckedChange={(checked) => updateSetting("enableTipping", checked)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="defaultTipPercent">Default Tip Percentage</Label>
                    <Input
                      id="defaultTipPercent"
                      type="number"
                      min="0"
                      max="50"
                      value={settings.defaultTipPercent}
                      onChange={(e) => updateSetting("defaultTipPercent", Number.parseInt(e.target.value) || 0)}
                      disabled={!settings.enableTipping}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="flex items-center gap-2">
                      <Truck className="h-4 w-4" />
                      Enable Delivery Option
                    </Label>
                    <p className="text-sm text-muted-foreground">Allow customers to add delivery charges</p>
                  </div>
                  <Switch
                    checked={settings.enableDelivery}
                    onCheckedChange={(checked) => updateSetting("enableDelivery", checked)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="h-5 w-5" />
                  Customer Features
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Loyalty Program</Label>
                    <p className="text-sm text-muted-foreground">Enable customer loyalty points system</p>
                  </div>
                  <Switch
                    checked={settings.enableLoyaltyProgram}
                    onCheckedChange={(checked) => updateSetting("enableLoyaltyProgram", checked)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="loyaltyPointsRate">Loyalty Points Rate (points per $1)</Label>
                  <Input
                    id="loyaltyPointsRate"
                    type="number"
                    min="0"
                    step="0.1"
                    value={settings.loyaltyPointsRate}
                    onChange={(e) => updateSetting("loyaltyPointsRate", Number.parseFloat(e.target.value) || 0)}
                    disabled={!settings.enableLoyaltyProgram}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Customer Display</Label>
                    <p className="text-sm text-muted-foreground">Show order details on customer-facing display</p>
                  </div>
                  <Switch
                    checked={settings.enableCustomerDisplay}
                    onCheckedChange={(checked) => updateSetting("enableCustomerDisplay", checked)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Printer className="h-5 w-5" />
                  Hardware & Interface
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="receiptPrinter">Receipt Printer</Label>
                  <Select
                    value={settings.receiptPrinter}
                    onValueChange={(value) => updateSetting("receiptPrinter", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Default Printer</SelectItem>
                      <SelectItem value="thermal">Thermal Printer</SelectItem>
                      <SelectItem value="laser">Laser Printer</SelectItem>
                      <SelectItem value="none">No Printer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="receiptFooter">Receipt Footer Message</Label>
                  <Textarea
                    id="receiptFooter"
                    value={settings.receiptFooter}
                    onChange={(e) => updateSetting("receiptFooter", e.target.value)}
                    rows={2}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Quick Sale Mode</Label>
                      <p className="text-sm text-muted-foreground">Enable one-click product sales</p>
                    </div>
                    <Switch
                      checked={settings.enableQuickSale}
                      onCheckedChange={(checked) => updateSetting("enableQuickSale", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Offline Mode</Label>
                      <p className="text-sm text-muted-foreground">Continue sales when internet is down</p>
                    </div>
                    <Switch
                      checked={settings.enableOfflineMode}
                      onCheckedChange={(checked) => updateSetting("enableOfflineMode", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="flex items-center gap-2">
                        <Volume2 className="h-4 w-4" />
                        Sound Effects
                      </Label>
                      <p className="text-sm text-muted-foreground">Play sounds for POS actions</p>
                    </div>
                    <Switch
                      checked={settings.enableSoundEffects}
                      onCheckedChange={(checked) => updateSetting("enableSoundEffects", checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Notification Settings */}
        <TabsContent value="notifications">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Channels
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        Email Notifications
                      </Label>
                      <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                    </div>
                    <Switch
                      checked={settings.emailNotifications}
                      onCheckedChange={(checked) => updateSetting("emailNotifications", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="flex items-center gap-2">
                        <Smartphone className="h-4 w-4" />
                        SMS Notifications
                      </Label>
                      <p className="text-sm text-muted-foreground">Receive notifications via SMS</p>
                    </div>
                    <Switch
                      checked={settings.smsNotifications}
                      onCheckedChange={(checked) => updateSetting("smsNotifications", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Push Notifications</Label>
                      <p className="text-sm text-muted-foreground">Browser push notifications</p>
                    </div>
                    <Switch
                      checked={settings.pushNotifications}
                      onCheckedChange={(checked) => updateSetting("pushNotifications", checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Alert Types
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Low Stock Alerts</Label>
                      <p className="text-sm text-muted-foreground">Get notified when products are running low</p>
                    </div>
                    <Switch
                      checked={settings.lowStockAlerts}
                      onCheckedChange={(checked) => updateSetting("lowStockAlerts", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Overdue Invoice Alerts</Label>
                      <p className="text-sm text-muted-foreground">Get notified about overdue invoices</p>
                    </div>
                    <Switch
                      checked={settings.overdueInvoiceAlerts}
                      onCheckedChange={(checked) => updateSetting("overdueInvoiceAlerts", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Customer Birthday Alerts</Label>
                      <p className="text-sm text-muted-foreground">Remind about customer birthdays</p>
                    </div>
                    <Switch
                      checked={settings.customerBirthdayAlerts}
                      onCheckedChange={(checked) => updateSetting("customerBirthdayAlerts", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Supplier Payment Reminders</Label>
                      <p className="text-sm text-muted-foreground">Reminders for supplier payments</p>
                    </div>
                    <Switch
                      checked={settings.supplierPaymentReminders}
                      onCheckedChange={(checked) => updateSetting("supplierPaymentReminders", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>System Maintenance Alerts</Label>
                      <p className="text-sm text-muted-foreground">Notifications about system updates</p>
                    </div>
                    <Switch
                      checked={settings.systemMaintenanceAlerts}
                      onCheckedChange={(checked) => updateSetting("systemMaintenanceAlerts", checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Automated Reports
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Daily Sales Report</Label>
                      <p className="text-sm text-muted-foreground">Receive daily sales summary</p>
                    </div>
                    <Switch
                      checked={settings.dailySalesReport}
                      onCheckedChange={(checked) => updateSetting("dailySalesReport", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Weekly Inventory Report</Label>
                      <p className="text-sm text-muted-foreground">Weekly inventory status report</p>
                    </div>
                    <Switch
                      checked={settings.weeklyInventoryReport}
                      onCheckedChange={(checked) => updateSetting("weeklyInventoryReport", checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Display Settings */}
        <TabsContent value="display">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Appearance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="theme">Theme</Label>
                    <Select value={settings.theme} onValueChange={(value) => updateSetting("theme", value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="system">System</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dashboardLayout">Dashboard Layout</Label>
                    <Select
                      value={settings.dashboardLayout}
                      onValueChange={(value) => updateSetting("dashboardLayout", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="default">Default</SelectItem>
                        <SelectItem value="compact">Compact</SelectItem>
                        <SelectItem value="expanded">Expanded</SelectItem>
                        <SelectItem value="minimal">Minimal</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Enable Animations</Label>
                      <p className="text-sm text-muted-foreground">Smooth transitions and animations</p>
                    </div>
                    <Switch
                      checked={settings.enableAnimations}
                      onCheckedChange={(checked) => updateSetting("enableAnimations", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Compact Mode</Label>
                      <p className="text-sm text-muted-foreground">Reduce spacing for more content</p>
                    </div>
                    <Switch
                      checked={settings.compactMode}
                      onCheckedChange={(checked) => updateSetting("compactMode", checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Localization
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="language">Language</Label>
                    <Select value={settings.language} onValueChange={(value) => updateSetting("language", value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Spanish</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                        <SelectItem value="de">German</SelectItem>
                        <SelectItem value="it">Italian</SelectItem>
                        <SelectItem value="pt">Portuguese</SelectItem>
                        <SelectItem value="zh">Chinese</SelectItem>
                        <SelectItem value="ja">Japanese</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="timeFormat">Time Format</Label>
                    <Select value={settings.timeFormat} onValueChange={(value) => updateSetting("timeFormat", value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="12h">12 Hour (AM/PM)</SelectItem>
                        <SelectItem value="24h">24 Hour</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dateFormat">Date Format</Label>
                    <Select value={settings.dateFormat} onValueChange={(value) => updateSetting("dateFormat", value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                        <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                        <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                        <SelectItem value="DD-MM-YYYY">DD-MM-YYYY</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="numberFormat">Number Format</Label>
                    <Select
                      value={settings.numberFormat}
                      onValueChange={(value) => updateSetting("numberFormat", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1,234.56">1,234.56 (US)</SelectItem>
                        <SelectItem value="1.234,56">1.234,56 (EU)</SelectItem>
                        <SelectItem value="1 234,56">1 234,56 (FR)</SelectItem>
                        <SelectItem value="1'234.56">1'234.56 (CH)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="colors">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="h-5 w-5" />
                  Product Status Colors
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Customize the colors used for different product stock status indicators
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="inStockColor" className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      In Stock Color
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        id="inStockColor"
                        type="color"
                        value={colors.inStockColor}
                        onChange={(e) => updateColor("inStockColor", e.target.value)}
                        className="w-16 h-10 p-1 border rounded"
                      />
                      <Input
                        value={colors.inStockColor}
                        onChange={(e) => updateColor("inStockColor", e.target.value)}
                        placeholder="#22c55e"
                        className="flex-1"
                      />
                    </div>
                    <Badge style={{ backgroundColor: colors.inStockColor, color: "white" }}>
                      <CheckCircle className="h-3 w-3 mr-1" />
                      In Stock
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="lowStockColor" className="flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-amber-500" />
                      Low Stock Color
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        id="lowStockColor"
                        type="color"
                        value={colors.lowStockColor}
                        onChange={(e) => updateColor("lowStockColor", e.target.value)}
                        className="w-16 h-10 p-1 border rounded"
                      />
                      <Input
                        value={colors.lowStockColor}
                        onChange={(e) => updateColor("lowStockColor", e.target.value)}
                        placeholder="#f59e0b"
                        className="flex-1"
                      />
                    </div>
                    <Badge style={{ backgroundColor: colors.lowStockColor, color: "white" }}>
                      <AlertTriangle className="h-3 w-3 mr-1" />
                      Low Stock
                    </Badge>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="outStockColor" className="flex items-center gap-2">
                      <XCircle className="h-4 w-4 text-red-500" />
                      Out of Stock Color
                    </Label>
                    <div className="flex gap-2">
                      <Input
                        id="outStockColor"
                        type="color"
                        value={colors.outStockColor}
                        onChange={(e) => updateColor("outStockColor", e.target.value)}
                        className="w-16 h-10 p-1 border rounded"
                      />
                      <Input
                        value={colors.outStockColor}
                        onChange={(e) => updateColor("outStockColor", e.target.value)}
                        placeholder="#ef4444"
                        className="flex-1"
                      />
                    </div>
                    <Badge style={{ backgroundColor: colors.outStockColor, color: "white" }}>
                      <XCircle className="h-3 w-3 mr-1" />
                      Out of Stock
                    </Badge>
                  </div>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Color Preview</h4>
                    <p className="text-sm text-muted-foreground">
                      See how your custom colors will appear in the application
                    </p>
                  </div>
                  <Button variant="outline" onClick={resetColors}>
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reset to Default
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
                  <div className="text-center space-y-2">
                    <div
                      className="w-16 h-16 mx-auto rounded-lg flex items-center justify-center text-white"
                      style={{ backgroundColor: colors.inStockColor }}
                    >
                      <CheckCircle className="h-8 w-8" />
                    </div>
                    <p className="text-sm font-medium">Products Available</p>
                    <p className="text-xs text-muted-foreground">Good stock levels</p>
                  </div>
                  <div className="text-center space-y-2">
                    <div
                      className="w-16 h-16 mx-auto rounded-lg flex items-center justify-center text-white"
                      style={{ backgroundColor: colors.lowStockColor }}
                    >
                      <AlertTriangle className="h-8 w-8" />
                    </div>
                    <p className="text-sm font-medium">Running Low</p>
                    <p className="text-xs text-muted-foreground">Needs restocking</p>
                  </div>
                  <div className="text-center space-y-2">
                    <div
                      className="w-16 h-16 mx-auto rounded-lg flex items-center justify-center text-white"
                      style={{ backgroundColor: colors.outStockColor }}
                    >
                      <XCircle className="h-8 w-8" />
                    </div>
                    <p className="text-sm font-medium">Out of Stock</p>
                    <p className="text-xs text-muted-foreground">Unavailable</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Authentication & Access
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    min="5"
                    max="480"
                    value={settings.sessionTimeout}
                    onChange={(e) => updateSetting("sessionTimeout", Number.parseInt(e.target.value) || 30)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Require Password Change</Label>
                      <p className="text-sm text-muted-foreground">Force users to change password periodically</p>
                    </div>
                    <Switch
                      checked={settings.requirePasswordChange}
                      onCheckedChange={(checked) => updateSetting("requirePasswordChange", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Enable Two-Factor Authentication</Label>
                      <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                    </div>
                    <Switch
                      checked={settings.enableTwoFactor}
                      onCheckedChange={(checked) => updateSetting("enableTwoFactor", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>User Permissions</Label>
                      <p className="text-sm text-muted-foreground">Enable role-based access control</p>
                    </div>
                    <Switch
                      checked={settings.enableUserPermissions}
                      onCheckedChange={(checked) => updateSetting("enableUserPermissions", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>IP Restriction</Label>
                      <p className="text-sm text-muted-foreground">Restrict access to specific IP addresses</p>
                    </div>
                    <Switch
                      checked={settings.enableIPRestriction}
                      onCheckedChange={(checked) => updateSetting("enableIPRestriction", checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Data Protection
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Enable Audit Log</Label>
                      <p className="text-sm text-muted-foreground">Track all user actions and changes</p>
                    </div>
                    <Switch
                      checked={settings.enableAuditLog}
                      onCheckedChange={(checked) => updateSetting("enableAuditLog", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Data Encryption</Label>
                      <p className="text-sm text-muted-foreground">Encrypt sensitive data at rest</p>
                    </div>
                    <Switch
                      checked={settings.enableDataEncryption}
                      onCheckedChange={(checked) => updateSetting("enableDataEncryption", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Auto Backup</Label>
                      <p className="text-sm text-muted-foreground">Automatically backup data</p>
                    </div>
                    <Switch
                      checked={settings.enableAutoBackup}
                      onCheckedChange={(checked) => updateSetting("enableAutoBackup", checked)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="backupFrequency">Backup Frequency</Label>
                    <Select
                      value={settings.backupFrequency}
                      onValueChange={(value) => updateSetting("backupFrequency", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">Hourly</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dataRetentionDays">Data Retention (days)</Label>
                    <Input
                      id="dataRetentionDays"
                      type="number"
                      min="30"
                      max="3650"
                      value={settings.dataRetentionDays}
                      onChange={(e) => updateSetting("dataRetentionDays", Number.parseInt(e.target.value) || 365)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Integration Settings */}
        <TabsContent value="integrations">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cloud className="h-5 w-5" />
                  Cloud & Sync
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Cloud Sync</Label>
                      <p className="text-sm text-muted-foreground">Sync data across multiple devices</p>
                    </div>
                    <Switch
                      checked={settings.enableCloudSync}
                      onCheckedChange={(checked) => updateSetting("enableCloudSync", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>API Access</Label>
                      <p className="text-sm text-muted-foreground">Enable external API integrations</p>
                    </div>
                    <Switch
                      checked={settings.enableAPIAccess}
                      onCheckedChange={(checked) => updateSetting("enableAPIAccess", checked)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="webhookURL">Webhook URL</Label>
                  <Input
                    id="webhookURL"
                    value={settings.webhookURL}
                    onChange={(e) => updateSetting("webhookURL", e.target.value)}
                    placeholder="https://your-webhook-url.com/endpoint"
                    disabled={!settings.enableAPIAccess}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5" />
                  Communication
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Integration</Label>
                    <p className="text-sm text-muted-foreground">Connect email service for notifications</p>
                  </div>
                  <Switch
                    checked={settings.enableEmailIntegration}
                    onCheckedChange={(checked) => updateSetting("enableEmailIntegration", checked)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="emailProvider">Email Provider</Label>
                  <Select
                    value={settings.emailProvider}
                    onValueChange={(value) => updateSetting("emailProvider", value)}
                    disabled={!settings.enableEmailIntegration}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="smtp">SMTP</SelectItem>
                      <SelectItem value="sendgrid">SendGrid</SelectItem>
                      <SelectItem value="mailgun">Mailgun</SelectItem>
                      <SelectItem value="ses">Amazon SES</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>SMS Integration</Label>
                    <p className="text-sm text-muted-foreground">Connect SMS service for notifications</p>
                  </div>
                  <Switch
                    checked={settings.enableSMSIntegration}
                    onCheckedChange={(checked) => updateSetting("enableSMSIntegration", checked)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="smsProvider">SMS Provider</Label>
                  <Select
                    value={settings.smsProvider}
                    onValueChange={(value) => updateSetting("smsProvider", value)}
                    disabled={!settings.enableSMSIntegration}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="twilio">Twilio</SelectItem>
                      <SelectItem value="nexmo">Nexmo</SelectItem>
                      <SelectItem value="aws-sns">AWS SNS</SelectItem>
                      <SelectItem value="messagebird">MessageBird</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Business Integrations
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Accounting Integration</Label>
                    <p className="text-sm text-muted-foreground">Sync with accounting software</p>
                  </div>
                  <Switch
                    checked={settings.enableAccountingIntegration}
                    onCheckedChange={(checked) => updateSetting("enableAccountingIntegration", checked)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="accountingSoftware">Accounting Software</Label>
                  <Select
                    value={settings.accountingSoftware}
                    onValueChange={(value) => updateSetting("accountingSoftware", value)}
                    disabled={!settings.enableAccountingIntegration}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="quickbooks">QuickBooks</SelectItem>
                      <SelectItem value="xero">Xero</SelectItem>
                      <SelectItem value="sage">Sage</SelectItem>
                      <SelectItem value="freshbooks">FreshBooks</SelectItem>
                      <SelectItem value="wave">Wave</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5" />
                  System Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Debug Mode</Label>
                      <p className="text-sm text-muted-foreground">Enable detailed logging for troubleshooting</p>
                    </div>
                    <Switch
                      checked={settings.enableDebugMode}
                      onCheckedChange={(checked) => updateSetting("enableDebugMode", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Performance Monitoring</Label>
                      <p className="text-sm text-muted-foreground">Track system performance metrics</p>
                    </div>
                    <Switch
                      checked={settings.enablePerformanceMonitoring}
                      onCheckedChange={(checked) => updateSetting("enablePerformanceMonitoring", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Error Reporting</Label>
                      <p className="text-sm text-muted-foreground">Automatically report system errors</p>
                    </div>
                    <Switch
                      checked={settings.enableErrorReporting}
                      onCheckedChange={(checked) => updateSetting("enableErrorReporting", checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Maintenance Mode</Label>
                      <p className="text-sm text-muted-foreground">Put system in maintenance mode</p>
                    </div>
                    <Switch
                      checked={settings.enableMaintenanceMode}
                      onCheckedChange={(checked) => updateSetting("enableMaintenanceMode", checked)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="logLevel">Log Level</Label>
                    <Select value={settings.logLevel} onValueChange={(value) => updateSetting("logLevel", value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="error">Error</SelectItem>
                        <SelectItem value="warn">Warning</SelectItem>
                        <SelectItem value="info">Info</SelectItem>
                        <SelectItem value="debug">Debug</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cacheSize">Cache Size (MB)</Label>
                    <Input
                      id="cacheSize"
                      type="number"
                      min="10"
                      max="1000"
                      value={settings.cacheSize}
                      onChange={(e) => updateSetting("cacheSize", Number.parseInt(e.target.value) || 100)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    onClick={handleExportData}
                    className="flex items-center gap-2 bg-transparent"
                  >
                    <Download className="h-4 w-4" />
                    Export Settings
                  </Button>
                  <div>
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleImportData}
                      className="hidden"
                      id="import-settings"
                    />
                    <Button variant="outline" asChild className="flex items-center gap-2 bg-transparent">
                      <label htmlFor="import-settings" className="cursor-pointer">
                        <Upload className="h-4 w-4" />
                        Import Settings
                      </label>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
