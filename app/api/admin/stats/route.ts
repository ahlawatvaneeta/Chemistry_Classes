import { NextResponse } from "next/server"
import { getAllKeys, getData, getCounter } from "@/lib/redis"

export async function GET() {
  try {
    // Get total students
    const studentKeys = await getAllKeys("student:STUDENT*")
    const totalStudents = studentKeys.length

    // Get total tests
    const testKeys = await getAllKeys("test:TEST*")
    const totalTests = testKeys.length

    // Get active tests
    let activeTests = 0
    for (const key of testKeys) {
      const test = await getData(key)
      if (test && test.isActive) {
        activeTests++
      }
    }

    // Get total queries
    const totalQueries = (await getCounter("counters:queries")) || 0

    return NextResponse.json({
      totalStudents,
      totalTests,
      activeTests,
      totalQueries,
    })
  } catch (error) {
    console.error("Error fetching admin stats:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
