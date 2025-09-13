"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, Users, Trophy, Target, Play, BarChart3, Calendar, CheckCircle, Lock, ExternalLink } from "lucide-react"

export default function MockTestsPage() {
  const [selectedTest, setSelectedTest] = useState<string | null>(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [mockTests, setMockTests] = useState([])
  const [monthlyProgress, setMonthlyProgress] = useState([])
  const [completedTests, setCompletedTests] = useState([])
  const router = useRouter()

  useEffect(() => {
    checkAuthAndFetchData()
  }, [])

  const checkAuthAndFetchData = async () => {
    const storedAuth = localStorage.getItem("isAuthenticated")
    const storedToken = localStorage.getItem("authToken")
    const storedStudentData = localStorage.getItem("studentData")

    if (storedAuth === "true" && storedToken && storedStudentData) {
      const studentData = JSON.parse(storedStudentData)
      setIsAuthenticated(true)
      setUsername(studentData.studentName)

      // Fetch mock tests and progress data
      await fetchMockTests(storedToken)
      await fetchProgressData(storedToken)
    } else {
      router.push("/login")
    }
    setIsLoading(false)
  }

  const fetchMockTests = async (token: string) => {
    try {
      const response = await fetch("/api/mock-tests", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      if (response.ok) {
        const data = await response.json()
        setMockTests(data.mockTests)
      }
    } catch (error) {
      console.error("Error fetching mock tests:", error)
    }
  }

  const fetchProgressData = async (token: string) => {
    try {
      const response = await fetch("/api/student/progress", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      if (response.ok) {
        const data = await response.json()
        setMonthlyProgress(data.monthlyProgress)
        setCompletedTests(data.completedTests)
      }
    } catch (error) {
      console.error("Error fetching progress data:", error)
    }
  }

  const handleStartTest = (test: any) => {
    if (test.testLink) {
      // Open external test link in new tab
      window.open(test.testLink, "_blank", "noopener,noreferrer")
    } else {
      // Show message if no link is available
      alert("Test link not available. Please contact your instructor.")
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md text-center">
          <CardContent className="pt-6">
            <div className="bg-red-100 text-red-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Lock className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Restricted</h2>
            <p className="text-gray-600 mb-4">Please login with your student credentials to access mock tests.</p>
            <Button onClick={() => router.push("/login")} className="w-full">
              Go to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Proctored Mock Tests</h1>
              <p className="text-xl text-gray-600">
                Experience real exam conditions with AI-powered proctoring and detailed analytics
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Welcome back,</p>
              <p className="font-semibold text-blue-600">{username}</p>
            </div>
          </div>
        </div>

        <Tabs defaultValue="available" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="available">Available Tests</TabsTrigger>
            <TabsTrigger value="progress">Monthly Progress</TabsTrigger>
            <TabsTrigger value="completed">Completed Tests</TabsTrigger>
          </TabsList>

          <TabsContent value="available" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockTests.map((test: any) => (
                <Card key={test.id} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <CardTitle className="text-lg">{test.title}</CardTitle>
                      <Badge variant={test.difficulty === "Hard" ? "destructive" : "secondary"}>
                        {test.difficulty}
                      </Badge>
                    </div>
                    <CardDescription>Comprehensive test covering all subjects</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-2 text-gray-500" />
                        {test.duration}
                      </div>
                      <div className="flex items-center">
                        <Target className="h-4 w-4 mr-2 text-gray-500" />
                        {test.questions} Questions
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-2 text-gray-500" />
                        {test.participants} Participants
                      </div>
                      <div className="flex items-center">
                        <Trophy className="h-4 w-4 mr-2 text-gray-500" />
                        Proctored
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Subjects:</h4>
                      <div className="flex flex-wrap gap-2">
                        {test.subjects.map((subject: string, index: number) => (
                          <Badge key={index} variant="outline">
                            {subject}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button className="w-full" onClick={() => handleStartTest(test)} disabled={!test.testLink}>
                      <Play className="mr-2 h-4 w-4" />
                      {test.testLink ? "Start Test" : "Link Not Available"}
                      {test.testLink && <ExternalLink className="ml-2 h-4 w-4" />}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {mockTests.length === 0 && (
              <Card>
                <CardContent className="p-8 text-center">
                  <Trophy className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No Tests Available</h3>
                  <p className="text-gray-600">
                    No mock tests are currently available. Please check back later or contact your instructor.
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Proctoring Info */}
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-900">AI Proctoring Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      <span>Real-time monitoring</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      <span>Browser lockdown</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      <span>Screen recording</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      <span>Identity verification</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      <span>Suspicious activity detection</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      <span>Detailed reports</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="progress" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="mr-2 h-5 w-5" />
                  Monthly Progress Tracking
                </CardTitle>
                <CardDescription>Track your improvement over time with detailed analytics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {monthlyProgress.map((month: any, index: number) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <h3 className="font-semibold">{month.month}</h3>
                        <div className="text-sm text-gray-600">
                          Score: {month.score}% | Rank: {month.rank} | Percentile: {month.percentile}
                        </div>
                      </div>
                      <Progress value={month.score} className="h-2" />
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div className="text-center p-2 bg-blue-50 rounded">
                          <div className="font-semibold text-blue-600">{month.score}%</div>
                          <div className="text-gray-600">Average Score</div>
                        </div>
                        <div className="text-center p-2 bg-green-50 rounded">
                          <div className="font-semibold text-green-600">{month.rank}</div>
                          <div className="text-gray-600">Best Rank</div>
                        </div>
                        <div className="text-center p-2 bg-purple-50 rounded">
                          <div className="font-semibold text-purple-600">{month.percentile}</div>
                          <div className="text-gray-600">Percentile</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="completed" className="space-y-6">
            <div className="space-y-4">
              {completedTests.map((test: any, index: number) => (
                <Card key={index}>
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{test.test}</h3>
                        <p className="text-sm text-gray-600 flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {test.date}
                        </p>
                      </div>
                      <Badge variant="secondary">Completed</Badge>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-3 bg-blue-50 rounded">
                        <div className="text-2xl font-bold text-blue-600">
                          {test.score}/{test.maxScore}
                        </div>
                        <div className="text-sm text-gray-600">Score</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded">
                        <div className="text-2xl font-bold text-green-600">{test.rank}</div>
                        <div className="text-sm text-gray-600">Rank</div>
                      </div>
                      <div className="text-center p-3 bg-purple-50 rounded">
                        <div className="text-2xl font-bold text-purple-600">{test.percentile}%</div>
                        <div className="text-sm text-gray-600">Percentile</div>
                      </div>
                      <div className="flex items-center justify-center">
                        <Button variant="outline" size="sm">
                          View Report
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
