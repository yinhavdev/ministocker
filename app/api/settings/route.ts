import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"

export async function GET() {
  try {
    const db = getDatabase()
    const settings = db.prepare("SELECT key, value FROM settings").all()

    const settingsObj = settings.reduce((acc: any, setting: any) => {
      try {
        // Try to parse as JSON, fallback to string
        acc[setting.key] = JSON.parse(setting.value)
      } catch {
        acc[setting.key] = setting.value
      }
      return acc
    }, {})

    return NextResponse.json(settingsObj)
  } catch (error) {
    console.error("Error fetching settings:", error)
    return NextResponse.json({ error: "Failed to fetch settings" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const settings = await request.json()
    const db = getDatabase()

    const stmt = db.prepare(`
      INSERT OR REPLACE INTO settings (key, value, updated_at) 
      VALUES (?, ?, ?)
    `)

    const transaction = db.transaction(() => {
      for (const [key, value] of Object.entries(settings)) {
        const valueStr = typeof value === "string" ? value : JSON.stringify(value)
        stmt.run(key, valueStr, new Date().toISOString())
      }
    })

    transaction()

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error updating settings:", error)
    return NextResponse.json({ error: "Failed to update settings" }, { status: 500 })
  }
}
