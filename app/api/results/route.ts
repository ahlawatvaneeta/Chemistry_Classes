import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'
import { getAllKeys, getData, getList } from '@/lib/redis'

export async function GET(request: NextRequest) {
  try {
    // Verify JWT token
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const token = authHeader.substring(7)
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key') as any

    // Get all student keys to find top performers
    const studentKeys = await getAllKeys('student:STUDENT*')
    const allAttempts = []

    // Collect all test attempts
    for (const studentKey of studentKeys) {
      const studentId = studentKey.split(':')[1]
      const attempts = await getList(`student:attempts:${studentId}`)
      
      for (const attempt of attempts) {
        if (attempt.isCompleted) {
          const student = await getData(`student:${attempt.studentId}`)
          const program = await getData(`program:${student?.programId}`)
          const test = await getData(`test:${attempt.testId}`)
          
          allAttempts.push({
            ...attempt,
            studentName: student?.studentName || 'Unknown',
            programName: program?.programName || 'Unknown Program',
            testType: test?.testType || 'Unknown'
          })
        }
      }
    }

    // Get top 3 performers
    const toppers = allAttempts
      .sort((a, b) => b.percentile - a.percentile)
      .slice(0, 3)
      .map((topper, index) => ({
        name: topper.studentName,
        exam: formatTestType(topper.testType),
        rank: `AIR ${index + 1}`,
        score: `${topper.score}/${topper.totalMarks}`,
        program: topper.programName,
        percentile: topper.percentile,
        image: `/placeholder.svg?height=150&width=150`
      }))

    // Calculate yearly statistics
    const currentYear = new Date().getFullYear()
    const yearlyStats = []
    
    for (let year = currentYear; year >= currentYear - 2; year--) {
      const yearAttempts = allAttempts.filter(attempt => 
        new Date(attempt.attemptDate).getFullYear() === year
      )
      
      const jeeAttempts = yearAttempts.filter(attempt => 
        attempt.testType?.includes('JEE')
      ).length
      
      const neetAttempts = yearAttempts.filter(attempt => 
        attempt.testType === 'NEET'
      ).length
      
      const topPerformers = yearAttempts.filter(attempt => 
        attempt.percentile >= 99
      ).length
      
      const avgPercentile = yearAttempts.length > 0 
        ? yearAttempts.reduce((sum, attempt) => sum + attempt.percentile, 0) / yearAttempts.length
        : 0

      yearlyStats.push({
        year: year.toString(),
        jeeSelections: jeeAttempts,
        neetSelections: neetAttempts,
        topPerformers,
        avgPercentile: Math.round(avgPercentile)
      })
    }

    // Calculate program-wise results
    const programKeys = await getAllKeys('program:PROG*')
    const programResults = []

    for (const programKey of programKeys) {
      const program = await getData(programKey)
      if (program && program.isActive) {
        // Get students in this program
        const programStudents = []
        for (const studentKey of studentKeys) {
          const student = await getData(studentKey)
          if (student && student.programId === program.programId) {
            programStudents.push(student)
          }
        }

        // Get attempts for this program
        const programAttempts = allAttempts.filter(attempt => 
          programStudents.some(student => student.studentId === attempt.studentId)
        )

        const avgPercentile = programAttempts.length > 0
          ? programAttempts.reduce((sum, attempt) => sum + attempt.percentile, 0) / programAttempts.length
          : 0

        const bestPercentile = programAttempts.length > 0
          ? Math.max(...programAttempts.map(attempt => attempt.percentile))
          : 0

        const highPerformers = programAttempts.filter(attempt => 
          attempt.percentile >= 90
        ).length

        programResults.push({
          program: program.programName,
          programType: program.programType,
          totalStudents: programStudents.length,
          totalAttempts: programAttempts.length,
          avgPercentile: Math.round(avgPercentile),
          bestPercentile: Math.round(bestPercentile),
          highPerformers
        })
      }
    }

    return NextResponse.json({
      toppers,
      yearlyStats,
      programResults
    })

  } catch (error) {
    console.error('Results fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

function formatTestType(testType: string): string {
  switch (testType) {
    case 'JEE_MAIN':
      return 'JEE Main'
    case 'JEE_ADVANCED':
      return 'JEE Advanced'
    case 'NEET':
      return 'NEET'
    default:
      return testType
  }
}
