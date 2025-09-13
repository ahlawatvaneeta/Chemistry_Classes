"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Lock, Video, Calendar, Clock, CheckCircle } from "lucide-react"

export default function OnlineClassesPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState("")

  useEffect(() => {
    const storedAuth = localStorage.getItem("isAuthenticated")
    const storedToken = localStorage.getItem("authToken")
    const storedStudentData = localStorage.getItem("studentData")

    if (storedAuth === "true" && storedToken && storedStudentData) {
      const student = JSON.parse(storedStudentData)
      setIsAuthenticated(true)
      setUsername(student.studentName)
    } else {
      router.replace("/login")
    }
    setIsLoading(false)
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
            <p className="text-gray-600 mb-4">Please login with your student credentials to access online classes.</p>
            <Button onClick={() => router.push("/login")} className="w-full">
              Go to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const sessions = [
    { title: "Physics: Rotational Dynamics", date: "Fri, Sep 12", time: "6:00 PM - 7:30 PM", type: "Live" },
    { title: "Chemistry: Organic Reactions", date: "Sat, Sep 13", time: "5:00 PM - 6:30 PM", type: "Live" },
    { title: "Mathematics: Definite Integrals", date: "Sun, Sep 14", time: "10:00 AM - 11:30 AM", type: "Live" },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">Online Classes</h1>
          <p className="text-xl text-gray-600">
            Welcome back, <span className="text-blue-600 font-semibold">{username}</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sessions.map((s, idx) => (
            <Card key={idx} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg flex items-center">
                  <Video className="h-5 w-5 mr-2 text-blue-600" />
                  {s.title}
                </CardTitle>
                <CardDescription>Interactive live class with Q&amp;A</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center text-sm text-gray-600">
                  <Calendar className="h-4 w-4 mr-2" />
                  {s.date}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Clock className="h-4 w-4 mr-2" />
                  {s.time}
                </div>
                <Badge variant="secondary">{s.type}</Badge>
                <Button className="w-full">Join Class</Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8 bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">How Online Classes Work</CardTitle>
          </CardHeader>
          <CardContent className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                Live, interactive sessions
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                Doubt clearing at the end
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                Recordings available after class
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                Assignments and practice sheets
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                Class reminders and schedules
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
