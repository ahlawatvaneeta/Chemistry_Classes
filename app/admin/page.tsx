"use client"

import type React from "react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Users, BookOpen, FileText, BarChart3, Plus, Edit, Target } from "lucide-react"

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTests: 0,
    totalQueries: 0,
    activeTests: 0,
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchDashboardStats()
  }, [])

  const fetchDashboardStats = async () => {
    try {
      const response = await fetch("/api/admin/stats")
      if (response.ok) {
        const data = await response.json()
        setStats(data)
      }
    } catch (error) {
      console.error("Error fetching stats:", error)
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Admin Dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Excellence Academy Management Portal</p>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="outline" className="bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Go to Main Site
                </Button>
              </Link>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                Administrator
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Students</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.totalStudents}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Tests</p>
                  <p className="text-3xl font-bold text-green-600">{stats.totalTests}</p>
                </div>
                <BookOpen className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Tests</p>
                  <p className="text-3xl font-bold text-purple-600">{stats.activeTests}</p>
                </div>
                <FileText className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Queries</p>
                  <p className="text-3xl font-bold text-orange-600">{stats.totalQueries}</p>
                </div>
                <BarChart3 className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Admin Tabs */}
        <Tabs defaultValue="tests" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="tests">Mock Tests</TabsTrigger>
            <TabsTrigger value="results">Enter Results</TabsTrigger>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="queries">Queries</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="tests">
            <MockTestManagement />
          </TabsContent>

          <TabsContent value="results">
            <ResultsManagement />
          </TabsContent>

          <TabsContent value="students">
            <StudentsManagement />
          </TabsContent>

          <TabsContent value="queries">
            <QueriesManagement />
          </TabsContent>

          <TabsContent value="settings">
            <SettingsManagement />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

// Mock Test Management Component
function MockTestManagement() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Mock Test Management</h2>
        <Link href="/admin/tests">
          <Button className="bg-green-600 hover:bg-green-700">
            <Plus className="h-4 w-4 mr-2" />
            Manage Tests
          </Button>
        </Link>
      </div>

      <Card>
        <CardContent className="p-8 text-center">
          <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Test Management</h3>
          <p className="text-gray-600 mb-4">
            Create, edit, and manage mock tests for students. Add external test links that students can access directly.
          </p>
          <Link href="/admin/tests">
            <Button>
              <Edit className="h-4 w-4 mr-2" />
              Go to Test Management
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}

// Add Test Form Component
function AddTestForm({ onClose, onTestAdded }: { onClose: () => void; onTestAdded: () => void }) {
  const [formData, setFormData] = useState({
    testName: "",
    testType: "JEE_MAIN",
    durationMinutes: 180,
    totalQuestions: 90,
    totalMarks: 300,
    difficultyLevel: "Medium",
    testLink: "",
    subjects: ["Physics", "Chemistry", "Mathematics"],
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/admin/tests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        onTestAdded()
      }
    } catch (error) {
      console.error("Error adding test:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Mock Test</CardTitle>
        <CardDescription>Create a new mock test with external link</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Test Name</label>
              <input
                type="text"
                className="w-full p-2 border rounded-md"
                value={formData.testName}
                onChange={(e) => setFormData({ ...formData, testName: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Test Type</label>
              <select
                className="w-full p-2 border rounded-md"
                value={formData.testType}
                onChange={(e) => setFormData({ ...formData, testType: e.target.value })}
              >
                <option value="JEE_MAIN">JEE Main</option>
                <option value="JEE_ADVANCED">JEE Advanced</option>
                <option value="NEET">NEET</option>
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Duration (minutes)</label>
              <input
                type="number"
                className="w-full p-2 border rounded-md"
                value={formData.durationMinutes}
                onChange={(e) => setFormData({ ...formData, durationMinutes: Number.parseInt(e.target.value) })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Total Questions</label>
              <input
                type="number"
                className="w-full p-2 border rounded-md"
                value={formData.totalQuestions}
                onChange={(e) => setFormData({ ...formData, totalQuestions: Number.parseInt(e.target.value) })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Total Marks</label>
              <input
                type="number"
                className="w-full p-2 border rounded-md"
                value={formData.totalMarks}
                onChange={(e) => setFormData({ ...formData, totalMarks: Number.parseInt(e.target.value) })}
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Test Link (External)</label>
            <input
              type="url"
              className="w-full p-2 border rounded-md"
              placeholder="https://example.com/test-link"
              value={formData.testLink}
              onChange={(e) => setFormData({ ...formData, testLink: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Difficulty Level</label>
            <select
              className="w-full p-2 border rounded-md"
              value={formData.difficultyLevel}
              onChange={(e) => setFormData({ ...formData, difficultyLevel: e.target.value })}
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div className="flex justify-end space-x-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Adding..." : "Add Test"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

// Test Card Component
function TestCard({ test, onUpdate }: { test: any; onUpdate: () => void }) {
  const [isEditing, setIsEditing] = useState(false)

  const toggleTestStatus = async () => {
    try {
      const response = await fetch(`/api/admin/tests/${test.testId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !test.isActive }),
      })

      if (response.ok) {
        onUpdate()
      }
    } catch (error) {
      console.error("Error updating test:", error)
    }
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h3 className="text-lg font-semibold">{test.testName}</h3>
              <Badge variant={test.isActive ? "default" : "secondary"}>{test.isActive ? "Active" : "Inactive"}</Badge>
              <Badge variant="outline">{test.testType}</Badge>
            </div>

            <div className="grid md:grid-cols-4 gap-4 text-sm text-gray-600 mb-3">
              <div>Duration: {test.durationMinutes} min</div>
              <div>Questions: {test.totalQuestions}</div>
              <div>Marks: {test.totalMarks}</div>
              <div>Difficulty: {test.difficultyLevel}</div>
            </div>

            {test.testLink && (
              <div className="mb-3">
                <span className="text-sm font-medium">Test Link: </span>
                <a
                  href={test.testLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline text-sm"
                >
                  {test.testLink}
                </a>
              </div>
            )}
          </div>

          <div className="flex space-x-2">
            <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
              <Edit className="h-4 w-4" />
            </Button>
            <Button size="sm" variant={test.isActive ? "destructive" : "default"} onClick={toggleTestStatus}>
              {test.isActive ? "Disable" : "Enable"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Results Management Component
function ResultsManagement() {
  const [students, setStudents] = useState([])
  const [tests, setTests] = useState([])
  const [selectedStudent, setSelectedStudent] = useState("")
  const [selectedTest, setSelectedTest] = useState("")
  const [resultData, setResultData] = useState({
    score: "",
    timeTaken: "",
    rank: "",
    percentile: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    fetchStudents()
    fetchTests()
  }, [])

  const fetchStudents = async () => {
    try {
      const response = await fetch("/api/admin/students")
      if (response.ok) {
        const data = await response.json()
        setStudents(data.students)
      }
    } catch (error) {
      console.error("Error fetching students:", error)
    }
  }

  const fetchTests = async () => {
    try {
      const response = await fetch("/api/admin/tests")
      if (response.ok) {
        const data = await response.json()
        setTests(data.tests.filter((test: any) => test.isActive))
      }
    } catch (error) {
      console.error("Error fetching tests:", error)
    }
  }

  const handleSubmitResult = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedStudent || !selectedTest) return

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/admin/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId: selectedStudent,
          testId: selectedTest,
          ...resultData,
        }),
      })

      if (response.ok) {
        // Reset form
        setSelectedStudent("")
        setSelectedTest("")
        setResultData({ score: "", timeTaken: "", rank: "", percentile: "" })
        alert("Result submitted successfully!")
      }
    } catch (error) {
      console.error("Error submitting result:", error)
      alert("Error submitting result")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Enter Test Results</h2>

      <Card>
        <CardHeader>
          <CardTitle>Submit Student Result</CardTitle>
          <CardDescription>Enter marks and performance data for a student's test attempt</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmitResult} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Select Student</label>
                <select
                  className="w-full p-2 border rounded-md"
                  value={selectedStudent}
                  onChange={(e) => setSelectedStudent(e.target.value)}
                  required
                >
                  <option value="">Choose a student...</option>
                  {students.map((student: any) => (
                    <option key={student.studentId} value={student.studentId}>
                      {student.studentName} ({student.studentId})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Select Test</label>
                <select
                  className="w-full p-2 border rounded-md"
                  value={selectedTest}
                  onChange={(e) => setSelectedTest(e.target.value)}
                  required
                >
                  <option value="">Choose a test...</option>
                  {tests.map((test: any) => (
                    <option key={test.testId} value={test.testId}>
                      {test.testName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Score Obtained</label>
                <input
                  type="number"
                  className="w-full p-2 border rounded-md"
                  placeholder="e.g., 245"
                  value={resultData.score}
                  onChange={(e) => setResultData({ ...resultData, score: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Time Taken (minutes)</label>
                <input
                  type="number"
                  className="w-full p-2 border rounded-md"
                  placeholder="e.g., 175"
                  value={resultData.timeTaken}
                  onChange={(e) => setResultData({ ...resultData, timeTaken: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Rank</label>
                <input
                  type="number"
                  className="w-full p-2 border rounded-md"
                  placeholder="e.g., 456"
                  value={resultData.rank}
                  onChange={(e) => setResultData({ ...resultData, rank: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Percentile</label>
                <input
                  type="number"
                  step="0.01"
                  max="100"
                  className="w-full p-2 border rounded-md"
                  placeholder="e.g., 89.5"
                  value={resultData.percentile}
                  onChange={(e) => setResultData({ ...resultData, percentile: e.target.value })}
                  required
                />
              </div>
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? "Submitting Result..." : "Submit Result"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

// Students Management Component
function StudentsManagement() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Students Management</h2>
      <Card>
        <CardContent className="p-6">
          <p className="text-gray-600">Student management features coming soon...</p>
        </CardContent>
      </Card>
    </div>
  )
}

// Queries Management Component
function QueriesManagement() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Contact Queries</h2>
      <Card>
        <CardContent className="p-6">
          <p className="text-gray-600">Query management features coming soon...</p>
        </CardContent>
      </Card>
    </div>
  )
}

// Settings Management Component
function SettingsManagement() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">System Settings</h2>
      <Card>
        <CardContent className="p-6">
          <p className="text-gray-600">Settings management features coming soon...</p>
        </CardContent>
      </Card>
    </div>
  )
}
