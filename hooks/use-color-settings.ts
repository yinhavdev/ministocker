"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

interface ColorSettings {
  inStockColor: string
  lowStockColor: string
  outStockColor: string
}

interface ColorSettingsContextType {
  colors: ColorSettings
  updateColor: (key: keyof ColorSettings, color: string) => void
  resetColors: () => void
}

const defaultColors: ColorSettings = {
  inStockColor: "#22c55e", // green-500
  lowStockColor: "#f59e0b", // amber-500
  outStockColor: "#ef4444", // red-500
}

const ColorSettingsContext = createContext<ColorSettingsContextType | undefined>(undefined)

export function ColorSettingsProvider({ children }: { children: React.ReactNode }) {
  const [colors, setColors] = useState<ColorSettings>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("stock-manager-colors")
      return saved ? JSON.parse(saved) : defaultColors
    }
    return defaultColors
  })

  useEffect(() => {
    // Update CSS variables when colors change
    const root = document.documentElement
    root.style.setProperty("--color-status-in-stock", colors.inStockColor)
    root.style.setProperty("--color-status-low-stock", colors.lowStockColor)
    root.style.setProperty("--color-status-out-stock", colors.outStockColor)

    // Save to localStorage
    localStorage.setItem("stock-manager-colors", JSON.stringify(colors))
  }, [colors])

  const updateColor = (key: keyof ColorSettings, color: string) => {
    setColors((prev) => ({ ...prev, [key]: color }))
  }

  const resetColors = () => {
    setColors(defaultColors)
  }

  return (
    <ColorSettingsContext.Provider value={{ colors, updateColor, resetColors }}>
      {children}
    </ColorSettingsContext.Provider>
  )
}

export function useColorSettings() {
  const context = useContext(ColorSettingsContext)
  if (context === undefined) {
    throw new Error("useColorSettings must be used within a ColorSettingsProvider")
  }
  return context
}
