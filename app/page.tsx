import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Users, Trophy, Target, Clock, Star, ArrowRight, CheckCircle } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  const programs = [
    {
      id: 1,
      title: "Foundation Course (9th-10th)",
      description: "Strong foundation building for future competitive exams",
      duration: "2 Years",
      subjects: ["Mathematics", "Science", "Mental Ability"],
      features: ["Conceptual Learning", "Regular Tests", "Doubt Sessions"],
      image: "/images/program-foundation.jpg",
    },
    {
      id: 2,
      title: "NEET (11th-12th Medical)",
      description: "Comprehensive NEET preparation with medical focus",
      duration: "2 Years",
      subjects: ["Physics", "Chemistry", "Biology"],
      features: ["AIIMS Faculty", "Medical Entrance Tests", "Clinical Exposure"],
      image: "/images/program-neet.jpg",
    },
    {
      id: 3,
      title: "JEE Dropper Batch",
      description: "Intensive one-year program for JEE aspirants",
      duration: "1 Year",
      subjects: ["Physics", "Chemistry", "Mathematics"],
      features: ["Crash Course", "Daily Tests", "Rank Improvement"],
      image: "/images/program-jee-dropper.jpg",
    },
    // We keep 5 in data, but show only 3 on home:
   
    {
      id: 4,
      title: "JEE Main + Advanced (11th-12th)",
      description: "Complete preparation for JEE Main and Advanced",
      duration: "2 Years",
      subjects: ["Physics", "Chemistry", "Mathematics"],
      features: ["IIT Faculty", "Mock Tests", "Personal Mentoring"],
      image: "/images/program-jee.jpg",
    },
    {
      id: 5,
      title: "NEET Dropper Batch",
      description: "Focused one-year NEET preparation program",
      duration: "1 Year",
      subjects: ["Physics", "Chemistry", "Biology"],
      features: ["Intensive Study", "Medical Mock Tests", "Score Enhancement"],
      image: "/images/program-neet-dropper.jpg",
    },
  ]

  const facultyPreview = [
    {
      name: "Mr. Sanjay K Thakur",
      subject: "Chemistry",
      qualification: "B.Sc Chemistry, Delhi University",
      experience: "23+ years",
      image: "/faculty-physics.jpg",
    },
    {
      name: "Mrs. Sonali Bhattacharya",
      subject: "Botany",
      qualification: "Ph.D. Botany, Delhi University",
      experience: "20+ years",
      image: "/faculty-chemistry.jpg",
    },
    {
      name: "Mr. Bhanu Pratap Singh",
      subject: "Mathematics",
      qualification: "M.Tech, IIT Guwahati",
      experience: "10+ years",
      image: "/faculty-maths.jpg",
    },
  ]

  const achievements = [
    { metric: "500+", label: "JEE Selections" },
    { metric: "300+", label: "NEET Selections" },
    { metric: "50+", label: "IIT Selections" },
    { metric: "25+", label: "AIIMS Selections" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-50 to-green-100 py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="w-fit bg-green-600 hover:bg-green-700">India&apos;s Leading Coaching Institute</Badge>
              <h1 className="heading-font text-4xl lg:text-6xl font-bold text-gray-900">
              Excel in <span className="text-green-600">JEE</span> & <span className="text-emerald-600">NEET</span>
              </h1>

              <p className="text-xl text-gray-600 leading-relaxed">
                Transform your dreams into reality with our expert faculty, proven methodology, and comprehensive
                programs designed for JEE and NEET success.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/programs">
                  <Button size="lg" className="bg-green-600 hover:bg-green-700">
                    <BookOpen className="mr-2 h-5 w-5" />
                    Explore Programs
                  </Button>
                </Link>
                <Link href="/mock-tests">
                  <Button size="lg" variant="outline" className="border-green-600 text-green-700 bg-transparent">
                    <Target className="mr-2 h-5 w-5" />
                    Take Mock Test
                  </Button>
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
                {achievements.map((achievement, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-green-600">{achievement.metric}</div>
                    <div className="text-sm text-gray-600">{achievement.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/hero.jpg"
                alt="Focused students in a professional coaching classroom"
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-font text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Programs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive courses designed to excel in competitive examinations with expert guidance and proven
              methodologies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.slice(0, 3).map((program) => (
              <Card key={program.id} className="hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                <div className="relative h-44 w-full">
                  <Image
                    src={program.image || "/placeholder.svg"}
                    alt={program.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl">{program.title}</CardTitle>
                    <Badge variant="secondary">{program.duration}</Badge>
                  </div>
                  <CardDescription className="text-base">{program.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Subjects:</h4>
                    <div className="flex flex-wrap gap-2">
                      {program.subjects.map((subject, index) => (
                        <Badge key={index} variant="outline">
                          {subject}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {program.features.map((feature, index) => (
                        <li key={index} className="flex items-center text-sm">
                          <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button className="w-full bg-transparent text-green-700 border-green-600" variant="outline">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/programs">
              <Button size="lg" variant="outline" className="border-green-600 text-green-700 bg-transparent">
                View All Programs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Faculty Preview Section */}
      <section className="py-20 bg-emerald-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-font text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Meet Our Expert Faculty</h2>

            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Learn from the best minds in the industry with years of experience in competitive exam preparation.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {facultyPreview.map((faculty, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="pt-6">
                  <Image
                    src={faculty.image || "/placeholder.svg"}
                    alt={faculty.name}
                    width={200}
                    height={200}
                    className="rounded-full mx-auto mb-4"
                  />
                  <h3 className="heading-font text-xl font-bold mb-2">{faculty.name}</h3>
                  <Badge className="mb-3 bg-green-600 hover:bg-green-700">{faculty.subject}</Badge>
                  <p className="text-sm text-gray-600 mb-2">{faculty.qualification}</p>
                  <p className="text-sm text-gray-500">{faculty.experience} Experience</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Link href="/faculty">
              <Button size="lg" variant="outline" className="border-green-600 text-green-700 bg-transparent">
                <Users className="mr-2 h-5 w-5" />
                View All Faculty
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Alumni Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-font text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Alumni</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet some of our distinguished alumni who have excelled in their careers and academics.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <Image
                  src="/alumni-1.jpg"
                  alt="Alumni 1"
                  width={160}
                  height={160}
                  className="rounded-full mx-auto mb-4"
                />
                <h3 className="heading-font text-xl font-bold mb-2">Ananya Verma</h3>
                <Badge className="mb-2 bg-green-600 hover:bg-green-700">IIT Bombay, CSE</Badge>
                <p className="text-sm text-gray-600">AIR 112 - JEE Advanced</p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <Image
                  src="/alumni-2.jpg"
                  alt="Alumni 2"
                  width={160}
                  height={160}
                  className="rounded-full mx-auto mb-4"
                />
                <h3 className="heading-font text-xl font-bold mb-2">Rahul Mehta</h3>
                <Badge className="mb-2 bg-green-600 hover:bg-green-700">AIIMS Delhi, MBBS</Badge>
                <p className="text-sm text-gray-600">NEET Top 100</p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <Image
                  src="/alumni-3.jpg"
                  alt="Alumni 3"
                  width={160}
                  height={160}
                  className="rounded-full mx-auto mb-4"
                />
                <h3 className="heading-font text-xl font-bold mb-2">Ishita Roy</h3>
                <Badge className="mb-2 bg-green-600 hover:bg-green-700">IIT Delhi, EE</Badge>
                <p className="text-sm text-gray-600">JEE Main 99.6 Percentile</p>
              </CardContent>
            </Card>
          </div>
          <div className="text-center">
            <Link href="/alumni">
              <Button size="lg" variant="outline" className="border-green-600 text-green-700 bg-transparent">
                View All Alumni
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Mock Test Section */}
      <section className="py-20 bg-green-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="heading-font text-3xl lg:text-4xl font-bold">Proctored Mock Tests</h2>
              <p className="text-xl text-green-100">
                Experience real exam conditions with our AI-proctored mock tests. Track your progress, identify weak
                areas, and improve your performance with detailed analytics.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-emerald-200 mr-3" />
                  <span>AI-powered proctoring system</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-emerald-200 mr-3" />
                  <span>Detailed performance analytics</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-emerald-200 mr-3" />
                  <span>Monthly progress tracking</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-emerald-200 mr-3" />
                  <span>All India ranking system</span>
                </div>
              </div>
              <Link href="/mock-tests">
                <Button size="lg" className="mt-4 bg-white text-green-700 hover:bg-gray-100">
                  <Clock className="mr-2 h-5 w-5" />
                  Start Mock Test
                </Button>
              </Link>
            </div>
            <div className="relative">
              <Image
                src="/student-taking-mock-test.jpg"
                alt="Student taking mock test"
                width={500}
                height={400}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading-font text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Celebrating the achievements of our students who have excelled in JEE and NEET examinations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <Card className="text-center p-6">
              <Trophy className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="heading-font text-3xl font-bold text-gray-900">AIR 1</h3>
              <p className="text-gray-600">JEE Advanced 2024</p>
            </Card>
            <Card className="text-center p-6">
              <Trophy className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="heading-font text-3xl font-bold text-gray-900">AIR 3</h3>
              <p className="text-gray-600">NEET 2024</p>
            </Card>
            <Card className="text-center p-6">
              <Star className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="heading-font text-3xl font-bold text-gray-900">98.5%</h3>
              <p className="text-gray-600">Success Rate</p>
            </Card>
            <Card className="text-center p-6">
              <Users className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="heading-font text-3xl font-bold text-gray-900">5000+</h3>
              <p className="text-gray-600">Students Trained</p>
            </Card>
          </div>

          <div className="text-center">
            <Link href="/results">
              <Button size="lg" variant="outline" className="border-green-600 text-green-700 bg-transparent">
                View All Results
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
