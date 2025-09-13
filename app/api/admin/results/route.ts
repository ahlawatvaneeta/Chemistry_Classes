import { type NextRequest, NextResponse } from "next/server"
import { getData, setData, addToList, incrementCounter } from "@/lib/redis"

export async function POST(request: NextRequest) {
  try {
    const { studentId, testId, score, timeTaken, rank, percentile } = await request.json()

    // Validate student and test exist
    const student = await getData(`student:${studentId}`)
    const test = await getData(`test:${testId}`)

    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 })
    }

    if (!test) {
      return NextResponse.json({ error: "Test not found" }, { status: 404 })
    }

    // Generate unique attempt ID
    const attemptCount = await incrementCounter("counters:attempts")
    const attemptId = `ATT${String(attemptCount + 100).padStart(3, "0")}`

    // Calculate percentage
    const percentage = (Number.parseFloat(score) / test.totalMarks) * 100

    const testAttempt = {
      attemptId,
      studentId,
      testId,
      score: Number.parseFloat(score),
      totalMarks: test.totalMarks,
      percentage: Math.round(percentage * 100) / 100,
      rankAchieved: Number.parseInt(rank),
      percentile: Number.parseFloat(percentile),
      timeTakenMinutes: Number.parseInt(timeTaken),
      attemptDate: new Date().toISOString(),
      isCompleted: true,
      submittedBy: "admin",
    }

    // Save attempt
    await setData(`attempt:${attemptId}`, testAttempt)

    // Add to student's attempts list
    await addToList(`student:attempts:${studentId}`, testAttempt)

    // Update test participant counter
    await incrementCounter(`test:participants:${testId}`)

    return NextResponse.json({
      success: true,
      message: "Result submitted successfully",
      attemptId,
    })
  } catch (error) {
    console.error("Error submitting result:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
