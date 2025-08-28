import Database from "better-sqlite3"
import { readFileSync } from "fs"
import { join } from "path"

let db: Database.Database | null = null

export function getDatabase() {
  if (!db) {
    // Create database file in the project root
    db = new Database("stock-manager.db")

    // Enable foreign keys
    db.pragma("foreign_keys = ON")

    // Initialize database if needed
    initializeDatabase()
  }

  return db
}

function initializeDatabase() {
  if (!db) return

  try {
    // Check if tables exist
    const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all()

    if (tables.length === 0) {
      console.log("Initializing database...")

      // Read and execute schema
      const schemaPath = join(process.cwd(), "scripts", "001-create-database.sql")
      const schema = readFileSync(schemaPath, "utf8")
      db.exec(schema)

      // Read and execute seed data
      const seedPath = join(process.cwd(), "scripts", "002-seed-data.sql")
      const seedData = readFileSync(seedPath, "utf8")
      db.exec(seedData)

      console.log("Database initialized successfully!")
    }
  } catch (error) {
    console.error("Error initializing database:", error)
  }
}

// Close database connection on process exit
process.on("exit", () => {
  if (db) {
    db.close()
  }
})

process.on("SIGINT", () => {
  if (db) {
    db.close()
  }
  process.exit(0)
})
