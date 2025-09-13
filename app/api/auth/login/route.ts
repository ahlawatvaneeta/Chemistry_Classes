import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json()

    // Temporary demo login: accept any non-empty username/password.
    if (!username || !password) {
      return NextResponse.json({ error: "Username and password are required" }, { status: 400 })
    }

    // Create a demo student payload
    const student = {
      studentId: String(username).toUpperCase(),
      studentName: "Demo Student",
      email: "student@example.com",
      programId: "PROG001",
      programName: "Foundation Excellence Program",
      programType: "Foundation",
      role: "student",
    }

    // Sign a JWT token that other routes can verify
    const token = jwt.sign(student, process.env.JWT_SECRET || "your-secret-key", { expiresIn: "7d" })

    return NextResponse.json({
      success: true,
      token,
      student,
    })
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
