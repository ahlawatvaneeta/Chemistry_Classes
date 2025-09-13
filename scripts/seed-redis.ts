import bcrypt from "bcryptjs"
import { setData, addToList, incrementCounter } from "../lib/redis"

async function seedRedisData() {
  try {
    console.log("Starting Redis data seeding...")

    // Hash password for demo accounts
    const hashedPassword = await bcrypt.hash("pass123", 10)

    // Seed Programs
    const programs = [
      {
        programId: "PROG001",
        programName: "Foundation Excellence Program",
        programType: "Foundation",
        durationMonths: 24,
        fees: 45000,
        isActive: true,
        description: "Building Strong Roots (9th-10th Standard)",
        subjects: ["Mathematics", "Science", "Mental Ability", "English"],
        batchSize: "25-30 Students",
      },
      {
        programId: "PROG002",
        programName: "JEE Mastery Program",
        programType: "JEE",
        durationMonths: 24,
        fees: 75000,
        isActive: true,
        description: "Complete JEE Main + Advanced Preparation (11th-12th)",
        subjects: ["Physics", "Chemistry", "Mathematics"],
        batchSize: "20-25 Students",
      },
      {
        programId: "PROG003",
        programName: "NEET Champion Program",
        programType: "NEET",
        durationMonths: 24,
        fees: 70000,
        isActive: true,
        description: "Medical Entrance Excellence (11th-12th)",
        subjects: ["Physics", "Chemistry", "Biology"],
        batchSize: "25-30 Students",
      },
      {
        programId: "PROG004",
        programName: "JEE Dropper Intensive",
        programType: "JEE",
        durationMonths: 12,
        fees: 85000,
        isActive: true,
        description: "One Year Intensive JEE Preparation",
        subjects: ["Physics", "Chemistry", "Mathematics"],
        batchSize: "15-20 Students",
      },
      {
        programId: "PROG005",
        programName: "NEET Dropper Elite",
        programType: "NEET",
        durationMonths: 12,
        fees: 80000,
        isActive: true,
        description: "One Year Focused NEET Preparation",
        subjects: ["Physics", "Chemistry", "Biology"],
        batchSize: "15-20 Students",
      },
    ]

    for (const program of programs) {
      await setData(`program:${program.programId}`, program)
    }
    console.log("✅ Programs seeded")

    // Seed Students
    const students = [
      {
        studentId: "STUDENT001",
        studentName: "Arjun Sharma",
        email: "arjun.sharma@email.com",
        phone: "9876543210",
        passwordHash: hashedPassword,
        programId: "PROG002",
        enrollmentDate: new Date().toISOString(),
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        studentId: "STUDENT002",
        studentName: "Priya Patel",
        email: "priya.patel@email.com",
        phone: "9876543211",
        passwordHash: hashedPassword,
        programId: "PROG003",
        enrollmentDate: new Date().toISOString(),
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        studentId: "STUDENT003",
        studentName: "Rohit Kumar",
        email: "rohit.kumar@email.com",
        phone: "9876543212",
        passwordHash: hashedPassword,
        programId: "PROG004",
        enrollmentDate: new Date().toISOString(),
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        studentId: "STUDENT004",
        studentName: "Sneha Singh",
        email: "sneha.singh@email.com",
        phone: "9876543213",
        passwordHash: hashedPassword,
        programId: "PROG005",
        enrollmentDate: new Date().toISOString(),
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      {
        studentId: "STUDENT005",
        studentName: "Vikram Gupta",
        email: "vikram.gupta@email.com",
        phone: "9876543214",
        passwordHash: hashedPassword,
        programId: "PROG001",
        enrollmentDate: new Date().toISOString(),
        isActive: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ]

    for (const student of students) {
      await setData(`student:${student.studentId}`, student)
    }
    console.log("✅ Students seeded")

    // Seed Mock Tests
    const mockTests = [
      {
        testId: "TEST001",
        testName: "JEE Main Mock Test #1",
        testType: "JEE_MAIN",
        durationMinutes: 180,
        totalQuestions: 90,
        totalMarks: 300,
        difficultyLevel: "Medium",
        isActive: true,
        createdAt: new Date().toISOString(),
        subjects: ["Physics", "Chemistry", "Mathematics"],
        testLink: "https://forms.google.com/jee-main-mock-1", // Add sample test link
      },
      {
        testId: "TEST002",
        testName: "JEE Advanced Mock Test #1",
        testType: "JEE_ADVANCED",
        durationMinutes: 360,
        totalQuestions: 54,
        totalMarks: 360,
        difficultyLevel: "Hard",
        isActive: true,
        createdAt: new Date().toISOString(),
        subjects: ["Physics", "Chemistry", "Mathematics"],
        testLink: "https://forms.google.com/jee-advanced-mock-1",
      },
      {
        testId: "TEST003",
        testName: "NEET Mock Test #1",
        testType: "NEET",
        durationMinutes: 200,
        totalQuestions: 180,
        totalMarks: 720,
        difficultyLevel: "Medium",
        isActive: true,
        createdAt: new Date().toISOString(),
        subjects: ["Physics", "Chemistry", "Biology"],
        testLink: "https://forms.google.com/neet-mock-1",
      },
      {
        testId: "TEST004",
        testName: "JEE Main Mock Test #2",
        testType: "JEE_MAIN",
        durationMinutes: 180,
        totalQuestions: 90,
        totalMarks: 300,
        difficultyLevel: "Hard",
        isActive: true,
        createdAt: new Date().toISOString(),
        subjects: ["Physics", "Chemistry", "Mathematics"],
        testLink: "https://forms.google.com/jee-main-mock-2",
      },
      {
        testId: "TEST005",
        testName: "NEET Mock Test #2",
        testType: "NEET",
        durationMinutes: 200,
        totalQuestions: 180,
        totalMarks: 720,
        difficultyLevel: "Hard",
        isActive: true,
        createdAt: new Date().toISOString(),
        subjects: ["Physics", "Chemistry", "Biology"],
        testLink: "https://forms.google.com/neet-mock-2",
      },
    ]

    for (const test of mockTests) {
      await setData(`test:${test.testId}`, test)
      await incrementCounter("test:participants:" + test.testId) // Initialize participant counter
    }
    console.log("✅ Mock tests seeded")

    // Seed Sample Test Attempts
    const testAttempts = [
      {
        attemptId: "ATT001",
        studentId: "STUDENT001",
        testId: "TEST001",
        score: 245,
        totalMarks: 300,
        percentage: 81.67,
        rankAchieved: 456,
        percentile: 89.5,
        timeTakenMinutes: 175,
        attemptDate: new Date().toISOString(),
        isCompleted: true,
      },
      {
        attemptId: "ATT002",
        studentId: "STUDENT002",
        testId: "TEST003",
        score: 580,
        totalMarks: 720,
        percentage: 80.56,
        rankAchieved: 234,
        percentile: 92.3,
        timeTakenMinutes: 195,
        attemptDate: new Date().toISOString(),
        isCompleted: true,
      },
      {
        attemptId: "ATT003",
        studentId: "STUDENT003",
        testId: "TEST002",
        score: 285,
        totalMarks: 360,
        percentage: 79.17,
        rankAchieved: 678,
        percentile: 87.2,
        timeTakenMinutes: 355,
        attemptDate: new Date().toISOString(),
        isCompleted: true,
      },
    ]

    for (const attempt of testAttempts) {
      await setData(`attempt:${attempt.attemptId}`, attempt)
      await addToList(`student:attempts:${attempt.studentId}`, attempt)
    }
    console.log("✅ Test attempts seeded")

    // Seed Student Progress Data
    const progressData = [
      {
        progressId: "PROG_001",
        studentId: "STUDENT001",
        monthYear: "2024-01",
        averageScore: 65,
        bestRank: 1250,
        bestPercentile: 78,
        testsAttempted: 4,
        improvementScore: 0,
        createdAt: new Date().toISOString(),
      },
      {
        progressId: "PROG_002",
        studentId: "STUDENT001",
        monthYear: "2024-02",
        averageScore: 72,
        bestRank: 980,
        bestPercentile: 82,
        testsAttempted: 5,
        improvementScore: 7,
        createdAt: new Date().toISOString(),
      },
      {
        progressId: "PROG_003",
        studentId: "STUDENT001",
        monthYear: "2024-03",
        averageScore: 78,
        bestRank: 750,
        bestPercentile: 86,
        testsAttempted: 6,
        improvementScore: 6,
        createdAt: new Date().toISOString(),
      },
      {
        progressId: "PROG_004",
        studentId: "STUDENT001",
        monthYear: "2024-04",
        averageScore: 85,
        bestRank: 520,
        bestPercentile: 91,
        testsAttempted: 7,
        improvementScore: 7,
        createdAt: new Date().toISOString(),
      },
    ]

    for (const progress of progressData) {
      await setData(`progress:${progress.progressId}`, progress)
      await addToList(`student:progress:${progress.studentId}`, progress)
    }
    console.log("✅ Student progress seeded")

    // Initialize counters
    await setData("counters:students", students.length)
    await setData("counters:programs", programs.length)
    await setData("counters:tests", mockTests.length)
    await setData("counters:attempts", testAttempts.length)
    await setData("counters:queries", 0)

    // Seed some statistics
    const stats = {
      totalStudents: 1500,
      jeeSelections: 520,
      neetSelections: 380,
      iitSelections: 65,
      aiimsSelections: 28,
      successRate: 95,
      avgRating: 4.8,
    }
    await setData("stats:overall", stats)

    console.log("🎉 Redis data seeding completed successfully!")
  } catch (error) {
    console.error("❌ Error seeding Redis data:", error)
  }
}

// Run the seeding function
seedRedisData()
