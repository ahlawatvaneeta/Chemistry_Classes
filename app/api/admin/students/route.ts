import { NextResponse } from "next/server"
import { getAllKeys, getData } from "@/lib/redis"

export async function GET() {
  try {
    const studentKeys = await getAllKeys("student:STUDENT*")
    const students = []

    for (const key of studentKeys) {
      const student = await getData(key)
      if (student && student.isActive) {
        // Remove sensitive data
        const { passwordHash, ...safeStudent } = student
        students.push(safeStudent)
      }
    }

    // Sort by student name
    students.sort((a, b) => a.studentName.localeCompare(b.studentName))

    return NextResponse.json({ students })
  } catch (error) {
    console.error("Error fetching students:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
