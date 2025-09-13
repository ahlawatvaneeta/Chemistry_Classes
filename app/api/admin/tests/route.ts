import { type NextRequest, NextResponse } from "next/server"
import { getAllKeys, getData, setData, incrementCounter } from "@/lib/redis"

export async function GET() {
  try {
    const testKeys = await getAllKeys("test:TEST*")
    const tests = []

    for (const key of testKeys) {
      const test = await getData(key)
      if (test) {
        tests.push(test)
      }
    }

    // Sort by creation date (newest first)
    tests.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    return NextResponse.json({ tests })
  } catch (error) {
    console.error("Error fetching tests:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const testData = await request.json()

    // Generate unique test ID
    const testCount = await incrementCounter("counters:tests")
    const testId = `TEST${String(testCount + 100).padStart(3, "0")}`

    const newTest = {
      testId,
      testName: testData.testName,
      testType: testData.testType,
      durationMinutes: testData.durationMinutes,
      totalQuestions: testData.totalQuestions,
      totalMarks: testData.totalMarks,
      difficultyLevel: testData.difficultyLevel,
      testLink: testData.testLink || null, // Add testLink field
      subjects: testData.subjects,
      isActive: true,
      createdAt: new Date().toISOString(),
      createdBy: "admin",
    }

    // Save test to Redis
    await setData(`test:${testId}`, newTest)

    return NextResponse.json({
      success: true,
      message: "Test created successfully",
      testId,
      testLink: newTest.testLink, // Include testLink in the response
    })
  } catch (error) {
    console.error("Error creating test:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
