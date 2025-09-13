import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Award, BookOpen, Users } from "lucide-react"
import Image from "next/image"

export default function FacultyPage() {
  const faculty = [
     {
      name: "Mr. Sanjay K Thakur",
      subject: "Chemistry",
      qualification: "B.Sc. Chemistry, Delhi University",
      experience: "23+ years",
      specialization: "Organic Chemistry, Physical Chemistry",
      achievements: ["Ex Sr Faculty of Bansal Classes","Ex Sr Faculty of Resonance Kota", "Sr Prof: Brilliant Tutorials","Chemistry Olympiad Trainer"],
      rating: 4.9,
      studentsGuided: 4500,
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      name: "Sonali Bhattacharya",
      subject: "Biology",
      qualification: "Ph.D. Botany, Delhi University",
      experience: "20+ years",
      specialization: "Botany, Plant Physiology",
      achievements: ["NEET AIR-1 Mentor", "Medical Research Expert", "NEET, AIPMT,AIIMS Topper Mentor"],
      rating: 4.9,
      studentsGuided: 2500,
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      name: "Bhanu Pratap Singh",
      subject: "Mathematics",
      qualification: "M.Tech, IIT Guwahati",
      experience: "10+ years",
      specialization: "Calculus, Algebra, Coordinate Geometry",
      achievements: ["IIT Alumni", "Sr Faculty FIITJEE,New Delhi",,"Maths Olympiad Trainer"],
      rating: 4.9,
      studentsGuided: 3000,
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      name: "Sanjeev Kumar",
      subject: "Physics",
      qualification: "M.Tech, NIT Delhi",
      experience: "11+ years",
      specialization: "Mechanics, Thermodynamics, Modern Physics",
      achievements: ["IIT Faculty", "Published 25+ Research Papers", "JEE Topper Mentor"],
      rating: 4.8,
      studentsGuided: 1800,
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      name: "Dr. Manish Kumar",
      subject: "Zoology",
      qualification: "Ph.D. Zoology, Darbanga",
      experience: "20+ years",
      specialization: "Zoology, Human Physiology",
      achievements: ["NEET AIR-1 Mentor", "Medical Research Expert", "NEET, AIPMT,AIIMS Topper Mentor"],
      rating: 4.7,
      studentsGuided: 2100,
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      name: "S.K Mishra",
      subject: "Physics",
      qualification: "Ph.D. Physics, IISc Bangalore",
      experience: "17+ years",
      specialization: "Optics, Electromagnetism, Quantum Physics",
      achievements: ["IISc Researcher", "Women in Science Award", "JEE Advanced Expert"],
      rating: 4.9,
      studentsGuided: 1900,
      image: "/placeholder.svg?height=300&width=300",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Meet Our Expert Faculty</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn from the best minds in the industry with years of experience in competitive exam preparation and
            proven track records of success.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {faculty.map((teacher, index) => (
            <Card key={index} className="hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <CardContent className="p-0">
                <div className="relative">
                  <Image
                    src={teacher.image || "/placeholder.svg"}
                    alt={teacher.name}
                    width={300}
                    height={300}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 mr-1" />
                    <span className="text-sm font-semibold">{teacher.rating}</span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{teacher.name}</h3>
                    <Badge className="mb-2">{teacher.subject}</Badge>
                    <p className="text-sm text-gray-600">{teacher.qualification}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-blue-50 rounded-lg p-3">
                      <div className="flex items-center justify-center mb-1">
                        <BookOpen className="h-4 w-4 text-blue-600 mr-1" />
                      </div>
                      <div className="text-sm font-semibold text-blue-600">{teacher.experience}</div>
                      <div className="text-xs text-gray-600">Experience</div>
                    </div>
                    <div className="bg-green-50 rounded-lg p-3">
                      <div className="flex items-center justify-center mb-1">
                        <Users className="h-4 w-4 text-green-600 mr-1" />
                      </div>
                      <div className="text-sm font-semibold text-green-600">{teacher.studentsGuided}+</div>
                      <div className="text-xs text-gray-600">Students</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Specialization:</h4>
                    <p className="text-sm text-gray-600">{teacher.specialization}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                      <Award className="h-4 w-4 mr-1" />
                      Achievements:
                    </h4>
                    <ul className="space-y-1">
                      {teacher.achievements.map((achievement, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex items-start">
                          <span className="text-blue-500 mr-2">•</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Faculty Stats */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Our Faculty Excellence</h2>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-blue-600">15+</div>
              <div className="text-gray-600">Average Experience</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-green-600">12,000+</div>
              <div className="text-gray-600">Students Guided</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-purple-600">4.8</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-orange-600">100%</div>
              <div className="text-gray-600">IIT/AIIMS Alumni</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
