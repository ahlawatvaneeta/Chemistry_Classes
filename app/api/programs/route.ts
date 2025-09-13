import { NextRequest, NextResponse } from 'next/server'
import { getAllKeys, getData } from '@/lib/redis'

export async function GET(request: NextRequest) {
  try {
    // Get all program keys
    const programKeys = await getAllKeys('program:PROG*')
    
    const programs = []
    for (const key of programKeys) {
      const program = await getData(key)
      if (program && program.isActive) {
        programs.push({
          id: program.programId,
          title: program.programName,
          subtitle: program.description,
          duration: `${program.durationMonths} ${program.durationMonths === 12 ? 'Year' : 'Years'}`,
          batchSize: program.batchSize,
          subjects: program.subjects,
          description: getDetailedDescription(program.programType, program.programName),
          features: getFeaturesByProgramType(program.programType),
          highlights: getHighlightsByProgramType(program.programType),
          fees: `₹${program.fees.toLocaleString()}/year`,
          image: `/placeholder.svg?height=300&width=400&text=${encodeURIComponent(program.programName)}`,
          rating: 4.8,
          studentsEnrolled: getRandomStudentCount(program.programType)
        })
      }
    }

    // Sort programs by program ID
    programs.sort((a, b) => a.id.localeCompare(b.id))

    return NextResponse.json({ programs })

  } catch (error) {
    console.error('Programs fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

function getDetailedDescription(programType: string, programName: string): string {
  const descriptions = {
    'Foundation': `Our Foundation Excellence Program is meticulously designed to build a strong conceptual foundation for students in grades 9-10. This program focuses on developing analytical thinking, problem-solving skills, and a deep understanding of fundamental concepts that will serve as stepping stones for competitive exam preparation.`,
    'JEE': `The ${programName} is our flagship course designed for students aspiring to crack JEE Main and Advanced. With expert faculty from IITs and a proven methodology, this program ensures comprehensive preparation covering all aspects of the JEE syllabus with advanced problem-solving techniques.`,
    'NEET': `The ${programName} is specifically crafted for medical aspirants aiming for top medical colleges. Our experienced faculty, including doctors and medical professionals, provide comprehensive coverage of the NEET syllabus with special emphasis on Biology and medical concepts.`
  }
  return descriptions[programType as keyof typeof descriptions] || 'Comprehensive program designed for academic excellence.'
}

function getFeaturesByProgramType(programType: string): string[] {
  const features = {
    'Foundation': [
      'Conceptual Learning Approach',
      'Regular Assessment Tests',
      'Doubt Clearing Sessions',
      'Study Material Included',
      'Parent-Teacher Meetings',
      'Career Guidance Sessions'
    ],
    'JEE': [
      'IIT Faculty Teaching',
      'Advanced Problem Solving',
      'Regular Mock Tests',
      'Personalized Mentoring',
      'Previous Year Analysis',
      'Rank Improvement Strategy'
    ],
    'NEET': [
      'Medical Professional Faculty',
      'NCERT Based Teaching',
      'Biology Lab Sessions',
      'Medical Entrance Mock Tests',
      'Clinical Case Studies',
      'AIIMS/JIPMER Preparation'
    ]
  }
  return features[programType as keyof typeof features] || ['Expert Teaching', 'Regular Tests', 'Study Materials']
}

function getHighlightsByProgramType(programType: string): string[] {
  const highlights = {
    'Foundation': [
      '95% students score above 90% in board exams',
      'Smooth transition to competitive exam preparation',
      'Strong foundation in PCM subjects'
    ],
    'JEE': [
      '85% students qualify JEE Main',
      '50+ IIT selections annually',
      'Average improvement of 15,000 ranks'
    ],
    'NEET': [
      '90% students qualify NEET',
      '25+ AIIMS selections',
      'Top medical college admissions'
    ]
  }
  return highlights[programType as keyof typeof highlights] || ['High Success Rate', 'Expert Faculty', 'Proven Results']
}

function getRandomStudentCount(programType: string): number {
  const baseCounts = {
    'Foundation': 450,
    'JEE': 320,
    'NEET': 380
  }
  const baseCount = baseCounts[programType as keyof typeof baseCounts] || 200
  return baseCount + Math.floor(Math.random() * 100)
}
