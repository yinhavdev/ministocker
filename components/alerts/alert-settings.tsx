"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bell, Package } from "lucide-react"

interface AlertSettingsProps {
  settings: {
    enableLowStockAlerts: boolean
    lowStockThreshold: number
    alertPosition: string
    alertSound: boolean
    autoHideAlerts: boolean
    autoHideDelay: number
  }
  onSettingChange: (key: string, value: any) => void
}

export function AlertSettings({ settings, onSettingChange }: AlertSettingsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Stock Alert Settings
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label>Enable Low Stock Alerts</Label>
            <p className="text-sm text-muted-foreground">Show notifications when products are running low</p>
          </div>
          <Switch
            checked={settings.enableLowStockAlerts}
            onCheckedChange={(checked) => onSettingChange("enableLowStockAlerts", checked)}
          />
        </div>

        <div className="space-y-3">
          <Label htmlFor="lowStockThreshold" className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            Low Stock Threshold
          </Label>
          <div className="space-y-2">
            <div className="flex items-center gap-4">
              <Slider
                value={[settings.lowStockThreshold]}
                onValueChange={(value) => onSettingChange("lowStockThreshold", value[0])}
                max={100}
                min={1}
                step={1}
                className="flex-1"
                disabled={!settings.enableLowStockAlerts}
              />
              <span className="w-12 text-sm font-medium">{settings.lowStockThreshold}</span>
            </div>
            <p className="text-xs text-muted-foreground">Alert when product quantity falls below this number</p>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="alertPosition">Alert Position</Label>
          <Select
            value={settings.alertPosition}
            onValueChange={(value) => onSettingChange("alertPosition", value)}
            disabled={!settings.enableLowStockAlerts}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="bottom-right">Bottom Right</SelectItem>
              <SelectItem value="bottom-left">Bottom Left</SelectItem>
              <SelectItem value="top-right">Top Right</SelectItem>
              <SelectItem value="top-left">Top Left</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Alert Sound</Label>
              <p className="text-sm text-muted-foreground">Play sound for new alerts</p>
            </div>
            <Switch
              checked={settings.alertSound}
              onCheckedChange={(checked) => onSettingChange("alertSound", checked)}
              disabled={!settings.enableLowStockAlerts}
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Auto Hide Alerts</Label>
              <p className="text-sm text-muted-foreground">Automatically hide after delay</p>
            </div>
            <Switch
              checked={settings.autoHideAlerts}
              onCheckedChange={(checked) => onSettingChange("autoHideAlerts", checked)}
              disabled={!settings.enableLowStockAlerts}
            />
          </div>
        </div>

        {settings.autoHideAlerts && (
          <div className="space-y-2">
            <Label htmlFor="autoHideDelay">Auto Hide Delay (seconds)</Label>
            <Input
              id="autoHideDelay"
              type="number"
              min="5"
              max="60"
              value={settings.autoHideDelay}
              onChange={(e) => onSettingChange("autoHideDelay", Number.parseInt(e.target.value) || 10)}
              disabled={!settings.enableLowStockAlerts}
            />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
