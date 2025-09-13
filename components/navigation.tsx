"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, BookOpen, Users, Target, Trophy, Phone, LogOut, User } from "lucide-react"

function Navigation() {
  const [isOpen, setIsOpen] = useState(false)       // mobile menu
  const [isMoreOpen, setIsMoreOpen] = useState(false) // desktop "More" dropdown
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [username, setUsername] = useState("")

  useEffect(() => {
    const storedAuth = localStorage.getItem("isAuthenticated")
    const storedStudentData = localStorage.getItem("studentData")
    if (storedAuth === "true" && storedStudentData) {
      const studentData = JSON.parse(storedStudentData)
      setIsAuthenticated(true)
      setUsername(studentData.studentName)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated")
    localStorage.removeItem("authToken")
    localStorage.removeItem("studentData")
    setIsAuthenticated(false)
    setUsername("")
  }

  // Original full list
  const navItems = [
    { href: "/", label: "Home", icon: BookOpen, public: true },
    { href: "/programs", label: "Programs", icon: BookOpen, public: true },
    { href: "/faculty", label: "Faculty", icon: Users, public: true },
    { href: "/alumni", label: "Alumni", icon: Users, public: true },
    { href: "/online-classes", label: "Online Classes", icon: Target, public: false },
    { href: "/mock-tests", label: "Mock Tests", icon: Target, public: false },
    { href: "/results", label: "Results", icon: Trophy, public: false },
    { href: "/contact", label: "Contact", icon: Phone, public: true },
  ]
  const publicNavItems = navItems.filter((item) => item.public || isAuthenticated)

  // After-login grouping
  const primaryAfterLogin = [
    { href: "/", label: "Home", icon: BookOpen },
    { href: "/online-classes", label: "Online Classes", icon: Target },
    { href: "/mock-tests", label: "Mock Tests", icon: Target },
  ]
  const moreAfterLogin = [
    { href: "/programs", label: "Programs", icon: BookOpen },
    { href: "/faculty", label: "Faculty", icon: Users },
    { href: "/alumni", label: "Alumni", icon: Users },
    { href: "/contact", label: "Contact", icon: Phone },
  ]

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-green-600 text-white p-2 rounded-lg">
              <BookOpen className="h-6 w-6" />
            </div>
            <span className="heading-font text-2xl lg:text-4xl font-bold text-gray-900">Chemistry Classes</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 relative">
            {!isAuthenticated ? (
              <>
                {publicNavItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-gray-700 hover:text-green-600 transition-colors duration-200 flex items-center space-x-1"
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                ))}
                <div className="flex items-center space-x-2">
                  <Link href="/login">
                    <Button className="bg-green-600 hover:bg-green-700">Student Login</Button>
                  </Link>
                </div>
              </>
            ) : (
              <>
                {/* Primary (inline) */}
                {primaryAfterLogin.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-gray-700 hover:text-green-600 transition-colors duration-200 flex items-center space-x-1"
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                ))}

                {/* More (hamburger dropdown) */}
                <div className="relative">
                  <button
                    className="p-2 rounded-lg hover:bg-gray-100"
                    onClick={() => setIsMoreOpen((v) => !v)}
                    aria-label="More menu"
                  >
                    <Menu className="h-5 w-5" />
                  </button>
                  {isMoreOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white border rounded-lg shadow-lg py-2">
                      {moreAfterLogin.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-green-600"
                          onClick={() => setIsMoreOpen(false)}
                        >
                          <item.icon className="h-4 w-4" />
                          <span>{item.label}</span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Profile + Logout */}
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2 text-gray-700">
                    <User className="h-4 w-4" />
                    <span className="text-sm">{username}</span>
                  </div>
                  <Button variant="outline" onClick={handleLogout} size="sm" className="bg-transparent">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </div>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              {!isAuthenticated ? (
                <>
                  {publicNavItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-gray-700 hover:text-green-600 transition-colors duration-200 flex items-center space-x-2 py-2"
                      onClick={() => setIsOpen(false)}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  ))}
                  <Link href="/login">
                    <Button className="bg-green-600 hover:bg-green-700 w-full">Student Login</Button>
                  </Link>
                </>
              ) : (
                <>
                  {/* Primary first */}
                  {primaryAfterLogin.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-gray-700 hover:text-green-600 transition-colors duration-200 flex items-center space-x-2 py-2"
                      onClick={() => setIsOpen(false)}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  ))}
                  {/* Divider */}
                  <div className="border-t my-2" />
                  {/* More items */}
                  {moreAfterLogin.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-gray-700 hover:text-green-600 transition-colors duration-200 flex items-center space-x-2 py-2"
                      onClick={() => setIsOpen(false)}
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </Link>
                  ))}
                  {/* Profile + Logout */}
                  <div className="border-t pt-2 space-y-2">
                    <div className="flex items-center space-x-2 text-gray-700 py-2">
                      <User className="h-4 w-4" />
                      <span className="text-sm">{username}</span>
                    </div>
                    <Button variant="outline" onClick={handleLogout} className="w-full bg-transparent">
                      <LogOut className="h-4 w-4 mr-2" />
                      Logout
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export { Navigation }

