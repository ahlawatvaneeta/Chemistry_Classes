import Link from "next/link"
import { BookOpen, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 text-white p-2 rounded-lg">
                <BookOpen className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold">JBANBA</span>
            </div>
            <p className="text-gray-400">
              Leading coaching institute for JEE and NEET preparation with expert faculty and proven results.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
              <Twitter className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
              <Instagram className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
              <Youtube className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/programs" className="block text-gray-400 hover:text-white">
                Programs
              </Link>
              <Link href="/faculty" className="block text-gray-400 hover:text-white">
                Faculty
              </Link>
              <Link href="/mock-tests" className="block text-gray-400 hover:text-white">
                Mock Tests
              </Link>
              <Link href="/results" className="block text-gray-400 hover:text-white">
                Results
              </Link>
              <Link href="/admissions" className="block text-gray-400 hover:text-white">
                Admissions
              </Link>
            </div>
          </div>

          {/* Programs */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Programs</h3>
            <div className="space-y-2">
              <div className="text-gray-400">Foundation (9th-10th)</div>
              <div className="text-gray-400">JEE (11th-12th)</div>
              <div className="text-gray-400">NEET (11th-12th)</div>
              <div className="text-gray-400">JEE Dropper</div>
              <div className="text-gray-400">NEET Dropper</div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-blue-400" />
                <span className="text-gray-400">Metro Pillar Number 626, A-1/28, Janakpuri, New Delhi, India</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <span className="text-gray-400">+91 96671 80342</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <span className="text-gray-400">info@excellenceacademy.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Excellence Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
