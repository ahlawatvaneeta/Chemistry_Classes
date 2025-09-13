import { type NextRequest, NextResponse } from "next/server"
import jwt from "jsonwebtoken"
import { getAllKeys, getData, getCounter } from "@/lib/redis"

export async function GET(request: NextRequest) {
  try {
    // Verify JWT token
    const authHeader = request.headers.get("authorization")
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "your-secret-key") as any

    // Get all test keys
    const testKeys = await getAllKeys("test:TEST*")

    const mockTests = []
    for (const key of testKeys) {
      const test = await getData(key)
      if (test && test.isActive) {
        const participants = await getCounter(`test:participants:${test.testId}`)

        mockTests.push({
          id: test.testId,
          title: test.testName,
          type: test.testType,
          duration: formatDuration(test.durationMinutes),
          questions: test.totalQuestions,
          totalMarks: test.totalMarks,
          difficulty: test.difficultyLevel,
          participants: participants || 0,
          subjects: test.subjects || getSubjectsByTestType(test.testType),
          status: "available",
          testLink: test.testLink || null, // Add testLink to response
        })
      }
    }

    // Sort by creation date (newest first)
    mockTests.sort((a, b) => b.id.localeCompare(a.id))

    return NextResponse.json({ mockTests })
  } catch (error) {
    console.error("Mock tests fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60

  if (hours > 0 && mins > 0) {
    return `${hours} hours ${mins} minutes`
  } else if (hours > 0) {
    return `${hours} hours`
  } else {
    return `${mins} minutes`
  }
}

function getSubjectsByTestType(testType: string): string[] {
  switch (testType) {
    case "JEE_MAIN":
    case "JEE_ADVANCED":
      return ["Physics", "Chemistry", "Mathematics"]
    case "NEET":
      return ["Physics", "Chemistry", "Biology"]
    default:
      return ["Physics", "Chemistry", "Mathematics"]
  }
}
