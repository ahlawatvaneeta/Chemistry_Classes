import { type NextRequest, NextResponse } from "next/server"
import { getData, setData } from "@/lib/redis"

export async function PATCH(request: NextRequest, { params }: { params: { testId: string } }) {
  try {
    const { testId } = params
    const updateData = await request.json()

    // Get existing test
    const existingTest = await getData(`test:${testId}`)
    if (!existingTest) {
      return NextResponse.json({ error: "Test not found" }, { status: 404 })
    }

    // Update test data
    const updatedTest = {
      ...existingTest,
      ...updateData,
      updatedAt: new Date().toISOString(),
    }

    // Save updated test
    await setData(`test:${testId}`, updatedTest)

    return NextResponse.json({
      success: true,
      message: "Test updated successfully",
    })
  } catch (error) {
    console.error("Error updating test:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
