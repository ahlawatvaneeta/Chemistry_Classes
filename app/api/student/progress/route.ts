import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import { getList, getData } from '@/lib/redis'

export async function GET(request: NextRequest) {
  try {
    // Verify JWT token
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key') as any

    // Get student's monthly progress
    const progressList = await getList(`student:progress:${decoded.studentId}`)
    
    // Get completed test attempts
    const attemptsList = await getList(`student:attempts:${decoded.studentId}`)

    const monthlyProgress = progressList
      .sort((a, b) => b.monthYear.localeCompare(a.monthYear))
      .map((progress: any) => ({
        month: formatMonthYear(progress.monthYear),
        score: progress.averageScore,
        rank: progress.bestRank,
        percentile: progress.bestPercentile,
        testsAttempted: progress.testsAttempted,
        improvement: progress.improvementScore
      }))

    const completedTests = []
    for (const attempt of attemptsList) {
      if (attempt.isCompleted) {
        const test = await getData(`test:${attempt.testId}`)
        completedTests.push({
          test: test?.testName || 'Unknown Test',
          score: attempt.score,
          maxScore: attempt.totalMarks,
          percentage: attempt.percentage,
          rank: attempt.rankAchieved,
          percentile: attempt.percentile,
          date: new Date(attempt.attemptDate).toISOString().split('T')[0]
        })
      }
    }

    // Sort completed tests by date (newest first)
    completedTests.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

    return NextResponse.json({
      monthlyProgress,
      completedTests
    })

  } catch (error) {
    console.error('Progress fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

function formatMonthYear(monthYear: string): string {
  const [year, month] = monthYear.split('-')
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]
  return `${monthNames[parseInt(month) - 1]} ${year}`
}
