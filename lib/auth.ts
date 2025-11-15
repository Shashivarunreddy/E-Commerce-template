import bcrypt from "bcryptjs"
import { sql } from "./db"

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10)
  return bcrypt.hash(password, salt)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

export async function getUserByEmail(email: string) {
  try {
    const result = await sql`
      SELECT * FROM "User" WHERE email = ${email}
    `
    return result[0] || null
  } catch (error) {
    console.error("Error fetching user:", error)
    return null
  }
}

export async function createUser(email: string, password: string, name: string) {
  try {
    const hashedPassword = await hashPassword(password)
    const result = await sql`
      INSERT INTO "User" (id, email, password, name, role)
      VALUES (${Math.random().toString(36).substr(2, 9)}, ${email}, ${hashedPassword}, ${name}, 'user')
      RETURNING id, email, name, role
    `
    return result[0]
  } catch (error) {
    console.error("Error creating user:", error)
    throw error
  }
}
