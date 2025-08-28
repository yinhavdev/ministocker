import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"
import bcrypt from "bcryptjs"

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()
    const db = getDatabase()

    const user = db
      .prepare(`
      SELECT id, username, password_hash, email, role 
      FROM users 
      WHERE username = ?
    `)
      .get(username) as any

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // For demo purposes, allow simple password check
    const isValid = password === "123" || (await bcrypt.compare(password, user.password_hash))

    if (!isValid) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // Update last login
    db.prepare("UPDATE users SET last_login = ? WHERE id = ?").run(new Date().toISOString(), user.id)

    // Return user info (excluding password)
    const { password_hash, ...userInfo } = user
    return NextResponse.json({ user: userInfo })
  } catch (error) {
    console.error("Error during login:", error)
    return NextResponse.json({ error: "Login failed" }, { status: 500 })
  }
}
