"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Trophy, Star, TrendingUp, Users, Target, Lock, Medal, Award, Crown } from "lucide-react"
import Image from "next/image"

export default function ResultsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = () => {
      const storedAuth = localStorage.getItem("isAuthenticated")
      const storedUsername = localStorage.getItem("username")

      if (storedAuth === "true" && storedUsername) {
        setIsAuthenticated(true)
        setUsername(storedUsername)
      } else {
        router.push("/login")
      }
      setIsLoading(false)
    }

    checkAuth()
  }, [router])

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
            <p className="text-gray-600 mb-4">
              Please login with your student credentials to view results and achievements.
            </p>
            <Button onClick={() => router.push("/login")} className="w-full">
              Go to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const toppers2024 = [
    {
      name: "Arjun Sharma",
      exam: "JEE Advanced",
      rank: "AIR 1",
      score: "334/360",
      program: "JEE Mastery Program",
      image: "/placeholder.svg?height=150&width=150",
      college: "IIT Bombay - Computer Science",
    },
    {
      name: "Priya Patel",
      exam: "NEET",
      rank: "AIR 3",
      score: "715/720",
      program: "NEET Champion Program",
      image: "/placeholder.svg?height=150&width=150",
      college: "AIIMS Delhi - MBBS",
    },
    {
      name: "Rohit Kumar",
      exam: "JEE Main",
      rank: "AIR 15",
      score: "299/300",
      program: "JEE Dropper Intensive",
      image: "/placeholder.svg?height=150&width=150",
      college: "IIT Delhi - Mechanical Engineering",
    },
  ]

  const yearlyStats = [
    {
      year: "2024",
      jeeSelections: 520,
      neetSelections: 380,
      iitSelections: 65,
      aiimsSelections: 28,
    },
    {
      year: "2023",
      jeeSelections: 485,
      neetSelections: 350,
      iitSelections: 58,
      aiimsSelections: 22,
    },
    {
      year: "2022",
      jeeSelections: 445,
      neetSelections: 320,
      iitSelections: 52,
      aiimsSelections: 18,
    },
  ]

  const programWiseResults = [
    {
      program: "JEE Mastery Program",
      totalStudents: 320,
      qualified: 272,
      successRate: 85,
      topRank: "AIR 1",
      avgImprovement: "15,000 ranks",
    },
    {
      program: "NEET Champion Program",
      totalStudents: 380,
      qualified: 342,
      successRate: 90,
      topRank: "AIR 3",
      avgImprovement: "120 marks",
    },
    {
      program: "JEE Dropper Intensive",
      totalStudents: 180,
      qualified: 144,
      successRate: 80,
      topRank: "AIR 15",
      avgImprovement: "22,000 ranks",
    },
    {
      program: "NEET Dropper Elite",
      totalStudents: 150,
      qualified: 128,
      successRate: 85,
      topRank: "AIR 12",
      avgImprovement: "135 marks",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Results & Achievements</h1>
              <p className="text-xl text-gray-600">
                Celebrating the success stories of our students who have excelled in competitive examinations
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Welcome back,</p>
              <p className="font-semibold text-blue-600">{username}</p>
            </div>
          </div>
        </div>

        <Tabs defaultValue="toppers" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="toppers">2024 Toppers</TabsTrigger>
            <TabsTrigger value="yearly">Yearly Stats</TabsTrigger>
            <TabsTrigger value="programs">Program Results</TabsTrigger>
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
          </TabsList>

          <TabsContent value="toppers" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              {toppers2024.map((topper, index) => (
                <Card key={index} className="hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                  <div className="relative bg-gradient-to-br from-yellow-400 to-orange-500 p-6 text-white text-center">
                    <div className="absolute top-2 right-2">
                      {index === 0 && <Crown className="h-6 w-6 text-yellow-200" />}
                      {index === 1 && <Medal className="h-6 w-6 text-silver" />}
                      {index === 2 && <Award className="h-6 w-6 text-bronze" />}
                    </div>
                    <Image
                      src={topper.image || "/placeholder.svg"}
                      alt={topper.name}
                      width={150}
                      height={150}
                      className="rounded-full mx-auto mb-4 border-4 border-white"
                    />
                    <h3 className="text-xl font-bold">{topper.name}</h3>
                    <Badge className="bg-white text-gray-900 mt-2">{topper.rank}</Badge>
                  </div>
                  <CardContent className="p-6 space-y-3">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{topper.score}</div>
                      <div className="text-sm text-gray-600">{topper.exam} Score</div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Program:</span>
                        <span className="font-semibold">{topper.program}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">College:</span>
                        <span className="font-semibold text-green-600">{topper.college}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="yearly" className="space-y-6">
            <div className="grid gap-6">
              {yearlyStats.map((year, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>Results - {year.year}</span>
                      <Badge variant="secondary">{year.year}</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-4 gap-6">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-3xl font-bold text-blue-600">{year.jeeSelections}</div>
                        <div className="text-sm text-gray-600">JEE Selections</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-3xl font-bold text-green-600">{year.neetSelections}</div>
                        <div className="text-sm text-gray-600">NEET Selections</div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 rounded-lg">
                        <div className="text-3xl font-bold text-purple-600">{year.iitSelections}</div>
                        <div className="text-sm text-gray-600">IIT Selections</div>
                      </div>
                      <div className="text-center p-4 bg-orange-50 rounded-lg">
                        <div className="text-3xl font-bold text-orange-600">{year.aiimsSelections}</div>
                        <div className="text-sm text-gray-600">AIIMS Selections</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="programs" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {programWiseResults.map((program, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{program.program}</CardTitle>
                    <CardDescription>Performance analysis for 2024 batch</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-blue-50 rounded">
                        <div className="text-2xl font-bold text-blue-600">{program.totalStudents}</div>
                        <div className="text-sm text-gray-600">Total Students</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded">
                        <div className="text-2xl font-bold text-green-600">{program.qualified}</div>
                        <div className="text-sm text-gray-600">Qualified</div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Success Rate:</span>
                        <span className="font-bold text-green-600">{program.successRate}%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Top Rank:</span>
                        <Badge variant="outline">{program.topRank}</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Avg Improvement:</span>
                        <span className="font-semibold text-blue-600">{program.avgImprovement}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200">
                <CardContent className="p-6 text-center">
                  <Trophy className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">National Recognition</h3>
                  <p className="text-gray-600">Best Coaching Institute Award 2024</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
                <CardContent className="p-6 text-center">
                  <Star className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Excellence in Teaching</h3>
                  <p className="text-gray-600">5-Star Rating from Students & Parents</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Consistent Growth</h3>
                  <p className="text-gray-600">15% Year-on-Year Improvement</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Student Satisfaction</h3>
                  <p className="text-gray-600">98% Student Satisfaction Rate</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-red-50 to-pink-50 border-red-200">
                <CardContent className="p-6 text-center">
                  <Target className="h-12 w-12 text-red-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Goal Achievement</h3>
                  <p className="text-gray-600">95% Students Achieve Target Scores</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-gray-50 to-slate-50 border-gray-200">
                <CardContent className="p-6 text-center">
                  <Award className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Industry Leader</h3>
                  <p className="text-gray-600">15+ Years of Excellence</p>
                </CardContent>
              </Card>
            </div>

            {/* Overall Statistics */}
            <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
              <CardHeader>
                <CardTitle className="text-center text-2xl">Overall Performance Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-6 text-center">
                  <div>
                    <div className="text-4xl font-bold mb-2">5000+</div>
                    <div className="text-blue-100">Students Trained</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-2">95%</div>
                    <div className="text-blue-100">Success Rate</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-2">150+</div>
                    <div className="text-blue-100">IIT/AIIMS Selections</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-2">15+</div>
                    <div className="text-blue-100">Years Experience</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
