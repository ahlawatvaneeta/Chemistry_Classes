"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { User, Lock, AlertCircle, Loader2 } from "lucide-react"

export default function LoginPage() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      })

      // Safely parse response: prefer JSON, fall back to text
      const contentType = response.headers.get("content-type") || ""
      let data: any = null
      try {
        if (contentType.includes("application/json")) {
          data = await response.json()
        } else {
          const text = await response.text()
          data = { error: text }
        }
      } catch {
        data = { error: "Unexpected server response. Please try again." }
      }

      if (response.ok && data?.success) {
        // Store authentication data
        localStorage.setItem("isAuthenticated", "true")
        localStorage.setItem("authToken", data.token)
        localStorage.setItem("studentData", JSON.stringify(data.student))

        // Redirect to mock tests
        router.push("/mock-tests")
      } else {
        setError(
          data?.error || `Login failed${response.status ? ` (status ${response.status})` : ""}. Please try again.`,
        )
      }
    } catch (err) {
      console.error("Login error:", err)
      setError("Network error. Please check your connection and try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="bg-blue-600 text-white p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <User className="h-8 w-8" />
          </div>
          <CardTitle className="text-2xl font-bold">Student Login</CardTitle>
          <CardDescription>
            Enter your credentials provided by Excellence Academy to access mock tests and track your progress.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Student ID</Label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your student ID (e.g., STUDENT001)"
                value={username}
                onChange={(e) => setUsername(e.target.value.toUpperCase())}
                required
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  <Lock className="mr-2 h-4 w-4" />
                  Sign In
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-900 mb-2">Temporary Demo Login:</h4>
            <div className="text-sm text-blue-700 space-y-1">
              <div>Use any Student ID (e.g., DEMO001) and any password to sign in.</div>
            </div>
            <p className="text-xs text-blue-600 mt-2">
              Authentication is temporarily simplified while we finish the frontend. We&apos;ll re-enable secure auth
              soon.
            </p>
          </div>

          <div className="mt-4 text-center text-sm text-gray-600">
            Don&apos;t have credentials? Contact the institute at{" "}
            <a href="tel:+919876543210" className="text-blue-600 hover:underline">
              +91 98765 43210
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
