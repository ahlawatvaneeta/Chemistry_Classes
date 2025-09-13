"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Plus,
  Eye,
  EyeOff,
  ExternalLink,
  BookOpen,
  Clock,
  Target,
  Users,
  CheckCircle,
  AlertCircle,
  Loader2,
  ArrowLeft,
} from "lucide-react"

export default function AdminTestsPage() {
  const [tests, setTests] = useState([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState({ type: "", text: "" })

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

  useEffect(() => {
    fetchTests()
  }, [])

  const fetchTests = async () => {
    try {
      const response = await fetch("/api/admin/tests")
      if (response.ok) {
        const data = await response.json()
        setTests(data.tests)
      }
    } catch (error) {
      console.error("Error fetching tests:", error)
      setMessage({ type: "error", text: "Failed to fetch tests" })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setMessage({ type: "", text: "" })

    try {
      const response = await fetch("/api/admin/tests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage({ type: "success", text: "Test created successfully!" })
        setFormData({
          testName: "",
          testType: "JEE_MAIN",
          durationMinutes: 180,
          totalQuestions: 90,
          totalMarks: 300,
          difficultyLevel: "Medium",
          testLink: "",
          subjects: ["Physics", "Chemistry", "Mathematics"],
        })
        setShowAddForm(false)
        fetchTests()
      } else {
        setMessage({ type: "error", text: data.error || "Failed to create test" })
      }
    } catch (error) {
      console.error("Error creating test:", error)
      setMessage({ type: "error", text: "Network error occurred" })
    } finally {
      setIsSubmitting(false)
    }
  }

  const toggleTestStatus = async (testId: string, currentStatus: boolean) => {
    try {
      const response = await fetch(`/api/admin/tests/${testId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !currentStatus }),
      })

      if (response.ok) {
        setMessage({
          type: "success",
          text: `Test ${!currentStatus ? "enabled" : "disabled"} successfully!`,
        })
        fetchTests()
      }
    } catch (error) {
      console.error("Error updating test:", error)
      setMessage({ type: "error", text: "Failed to update test status" })
    }
  }

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading tests...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Link href="/admin">
                <Button variant="outline" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Mock Test Management</h1>
                <p className="text-gray-600">Create and manage mock tests for students</p>
              </div>
            </div>
            <Button onClick={() => setShowAddForm(true)} className="bg-green-600 hover:bg-green-700">
              <Plus className="h-4 w-4 mr-2" />
              Add New Test
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Messages */}
        {message.text && (
          <Alert
            className={`mb-6 ${message.type === "success" ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}`}
          >
            {message.type === "success" ? (
              <CheckCircle className="h-4 w-4 text-green-600" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-600" />
            )}
            <AlertDescription className={message.type === "success" ? "text-green-800" : "text-red-800"}>
              {message.text}
            </AlertDescription>
          </Alert>
        )}

        {/* Add Test Form */}
        {showAddForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Plus className="h-5 w-5 mr-2" />
                Create New Mock Test
              </CardTitle>
              <CardDescription>Add a new mock test with external link for students to access</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="testName">Test Name *</Label>
                    <Input
                      id="testName"
                      type="text"
                      placeholder="e.g., JEE Main Mock Test #1"
                      value={formData.testName}
                      onChange={(e) => setFormData({ ...formData, testName: e.target.value })}
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="testType">Test Type *</Label>
                    <Select
                      value={formData.testType}
                      onValueChange={(value) => setFormData({ ...formData, testType: value })}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="JEE_MAIN">JEE Main</SelectItem>
                        <SelectItem value="JEE_ADVANCED">JEE Advanced</SelectItem>
                        <SelectItem value="NEET">NEET</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="testLink">Test Link (External) *</Label>
                  <Input
                    id="testLink"
                    type="url"
                    placeholder="https://example.com/test-link"
                    value={formData.testLink}
                    onChange={(e) => setFormData({ ...formData, testLink: e.target.value })}
                    required
                    disabled={isSubmitting}
                  />
                  <p className="text-sm text-gray-500">
                    Students will be redirected to this link when they click "Start Test"
                  </p>
                </div>

                <div className="grid md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (minutes) *</Label>
                    <Input
                      id="duration"
                      type="number"
                      min="1"
                      value={formData.durationMinutes}
                      onChange={(e) => setFormData({ ...formData, durationMinutes: Number.parseInt(e.target.value) })}
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="questions">Total Questions *</Label>
                    <Input
                      id="questions"
                      type="number"
                      min="1"
                      value={formData.totalQuestions}
                      onChange={(e) => setFormData({ ...formData, totalQuestions: Number.parseInt(e.target.value) })}
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="marks">Total Marks *</Label>
                    <Input
                      id="marks"
                      type="number"
                      min="1"
                      value={formData.totalMarks}
                      onChange={(e) => setFormData({ ...formData, totalMarks: Number.parseInt(e.target.value) })}
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="difficulty">Difficulty *</Label>
                    <Select
                      value={formData.difficultyLevel}
                      onValueChange={(value) => setFormData({ ...formData, difficultyLevel: value })}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Easy">Easy</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Hard">Hard</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex justify-end space-x-4">
                  <Button type="button" variant="outline" onClick={() => setShowAddForm(false)} disabled={isSubmitting}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Creating Test...
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 mr-2" />
                        Create Test
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Tests List */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">All Mock Tests ({tests.length})</h2>
          </div>

          {tests.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Tests Created</h3>
                <p className="text-gray-600 mb-4">
                  Create your first mock test to get started with student assessments.
                </p>
                <Button onClick={() => setShowAddForm(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create First Test
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {tests.map((test: any) => (
                <Card key={test.testId} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <h3 className="text-lg font-semibold">{test.testName}</h3>
                          <Badge variant={test.isActive ? "default" : "secondary"}>
                            {test.isActive ? "Active" : "Inactive"}
                          </Badge>
                          <Badge variant="outline">{test.testType.replace("_", " ")}</Badge>
                          <Badge variant={test.difficultyLevel === "Hard" ? "destructive" : "secondary"}>
                            {test.difficultyLevel}
                          </Badge>
                        </div>

                        <div className="grid md:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {formatDuration(test.durationMinutes)}
                          </div>
                          <div className="flex items-center">
                            <Target className="h-4 w-4 mr-1" />
                            {test.totalQuestions} Questions
                          </div>
                          <div className="flex items-center">
                            <BookOpen className="h-4 w-4 mr-1" />
                            {test.totalMarks} Marks
                          </div>
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            Created: {new Date(test.createdAt).toLocaleDateString()}
                          </div>
                        </div>

                        {test.testLink && (
                          <div className="mb-3 p-3 bg-blue-50 rounded-lg">
                            <div className="flex items-center justify-between">
                              <div>
                                <span className="text-sm font-medium text-blue-900">Test Link:</span>
                                <a
                                  href={test.testLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:underline text-sm ml-2 break-all"
                                >
                                  {test.testLink}
                                </a>
                              </div>
                              <Button size="sm" variant="outline" onClick={() => window.open(test.testLink, "_blank")}>
                                <ExternalLink className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2">
                          {test.subjects?.map((subject: string, index: number) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {subject}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex space-x-2 ml-4">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleTestStatus(test.testId, test.isActive)}
                          className={
                            test.isActive ? "text-red-600 hover:bg-red-50" : "text-green-600 hover:bg-green-50"
                          }
                        >
                          {test.isActive ? (
                            <>
                              <EyeOff className="h-4 w-4 mr-1" />
                              Disable
                            </>
                          ) : (
                            <>
                              <Eye className="h-4 w-4 mr-1" />
                              Enable
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
