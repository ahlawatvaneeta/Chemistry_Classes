import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Users, CheckCircle, Star, Award, TrendingUp } from "lucide-react"
import Image from "next/image"

export default function ProgramsPage() {
  const programs = [
    {
      id: 1,
      title: "Foundation Excellence Program",
      subtitle: "Building Strong Roots (9th-10th Standard)",
      duration: "2 Years",
      batchSize: "25-30 Students",
      subjects: ["Mathematics", "Science", "Mental Ability", "English"],
      description:
        "Our Foundation Excellence Program is meticulously designed to build a strong conceptual foundation for students in grades 9-10. This program focuses on developing analytical thinking, problem-solving skills, and a deep understanding of fundamental concepts that will serve as stepping stones for competitive exam preparation.",
      features: [
        "Conceptual Learning Approach",
        "Regular Assessment Tests",
        "Doubt Clearing Sessions",
        "Study Material Included",
        "Parent-Teacher Meetings",
        "Career Guidance Sessions",
      ],
      highlights: [
        "95% students score above 90% in board exams",
        "Smooth transition to competitive exam preparation",
        "Strong foundation in PCM subjects",
      ],
      image: "/images/program-foundation.jpg",
      rating: 4.8,
      studentsEnrolled: 450,
    },
    {
      id: 2,
      title: "JEE Mastery Program",
      subtitle: "Complete JEE Main + Advanced Preparation (11th-12th)",
      duration: "2 Years",
      batchSize: "20-25 Students",
      subjects: ["Physics", "Chemistry", "Mathematics"],
      description:
        "The JEE Mastery Program is our flagship course designed for students aspiring to crack JEE Main and Advanced. With expert faculty from IITs and a proven methodology, this program ensures comprehensive preparation covering all aspects of the JEE syllabus with advanced problem-solving techniques.",
      features: [
        "IIT Faculty Teaching",
        "Advanced Problem Solving",
        "Regular Mock Tests",
        "Personalized Mentoring",
        "Previous Year Analysis",
        "Rank Improvement Strategy",
      ],
      highlights: [
        "85% students qualify JEE Main",
        "50+ IIT selections annually",
        "Average improvement of 15,000 ranks",
      ],
      fees: "₹75,000/year",
      image: "/images/program-jee.jpg",
      rating: 4.9,
      studentsEnrolled: 320,
    },
    {
      id: 3,
      title: "NEET Champion Program",
      subtitle: "Medical Entrance Excellence (11th-12th)",
      duration: "2 Years",
      batchSize: "25-30 Students",
      subjects: ["Physics", "Chemistry", "Biology"],
      description:
        "The NEET Champion Program is specifically crafted for medical aspirants aiming for top medical colleges. Our experienced faculty, including doctors and medical professionals, provide comprehensive coverage of the NEET syllabus with special emphasis on Biology and medical concepts.",
      features: [
        "Medical Professional Faculty",
        "NCERT Based Teaching",
        "Biology Lab Sessions",
        "Medical Entrance Mock Tests",
        "Clinical Case Studies",
        "AIIMS/JIPMER Preparation",
      ],
      highlights: ["90% students qualify NEET", "25+ AIIMS selections", "Top medical college admissions"],
      fees: "₹70,000/year",
      image: "/images/program-neet.jpg",
      rating: 4.8,
      studentsEnrolled: 380,
    },
    {
      id: 4,
      title: "JEE Dropper Intensive",
      subtitle: "One Year Intensive JEE Preparation",
      duration: "1 Year",
      batchSize: "15-20 Students",
      subjects: ["Physics", "Chemistry", "Mathematics"],
      description:
        "Designed for students who want to dedicate one full year to JEE preparation, this intensive program offers accelerated learning with crash courses, intensive practice sessions, and focused preparation strategies to maximize score improvement in a limited timeframe.",
      features: [
        "Intensive Daily Classes",
        "Crash Course Modules",
        "Daily Practice Tests",
        "Rank Improvement Focus",
        "Previous Year Toppers Guidance",
        "Stress Management Sessions",
      ],
      highlights: [
        "Average rank improvement: 20,000+",
        "80% students improve their previous scores",
        "Fast-track learning methodology",
      ],
      fees: "₹85,000/year",
      image: "/images/program-jee-dropper.jpg",
      rating: 4.7,
      studentsEnrolled: 180,
    },
    {
      id: 5,
      title: "NEET Dropper Elite",
      subtitle: "One Year Focused NEET Preparation",
      duration: "1 Year",
      batchSize: "15-20 Students",
      subjects: ["Physics", "Chemistry", "Biology"],
      description:
        "The NEET Dropper Elite program is an intensive one-year course for students who want to improve their NEET scores. With focused teaching, extensive practice, and personalized attention, this program helps students achieve their target scores for top medical colleges.",
      features: [
        "Intensive Biology Focus",
        "Medical Entrance Strategies",
        "Daily Mock Tests",
        "Score Enhancement Techniques",
        "Medical College Counseling",
        "Revision & Practice Sessions",
      ],
      highlights: [
        "Average score improvement: 100+ marks",
        "85% students get government medical seats",
        "Specialized medical entrance coaching",
      ],
      fees: "₹80,000/year",
      image: "/images/program-neet-dropper.jpg",
      rating: 4.8,
      studentsEnrolled: 150,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Programs</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive courses designed to excel in competitive examinations with expert guidance, proven
            methodologies, and personalized attention for every student.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {programs.map((program) => (
            <Card key={program.id} className="hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <div className="relative">
                <Image
                  src={program.image || "/placeholder.svg"}
                  alt={program.title}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 flex items-center">
                  <Star className="h-4 w-4 text-yellow-500 mr-1" />
                  <span className="text-sm font-semibold">{program.rating}</span>
                </div>
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-green-600 text-white hover:bg-green-700">{program.duration}</Badge>
                </div>
              </div>

              <CardHeader>
                <div className="space-y-2">
                  <CardTitle className="text-xl">{program.title}</CardTitle>
                  <CardDescription className="text-base font-medium text-green-700">{program.subtitle}</CardDescription>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <p className="text-gray-700 leading-relaxed">{program.description}</p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-emerald-50 rounded-lg p-3 text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Users className="h-4 w-4 text-green-600 mr-1" />
                    </div>
                    <div className="text-sm font-semibold text-green-600">{program.batchSize}</div>
                    <div className="text-xs text-gray-600">Batch Size</div>
                  </div>
                  <div className="bg-green-50 rounded-lg p-3 text-center">
                    <div className="flex items-center justify-center mb-1">
                      <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                    </div>
                    <div className="text-sm font-semibold text-green-600">{program.studentsEnrolled}</div>
                    <div className="text-xs text-gray-600">Students Enrolled</div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Subjects Covered:</h4>
                  <div className="flex flex-wrap gap-2">
                    {program.subjects.map((subject, index) => (
                      <Badge key={index} variant="outline">
                        {subject}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Key Features:</h4>
                  <div className="grid grid-cols-1 gap-1">
                    {program.features.slice(0, 4).map((feature, index) => (
                      <div key={index} className="flex items-center text-sm">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                    <Award className="h-4 w-4 mr-1 text-green-600" />
                    Program Highlights:
                  </h4>
                  <ul className="space-y-1">
                    {program.highlights.map((highlight, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start">
                        <span className="text-green-600 mr-2">★</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex justify-between items-center pt-4 border-t">
                  {/* <div>
                    <div className="text-2xl font-bold text-green-600">{program.fees}</div>
                    <div className="text-sm text-gray-600">Program Fee</div>
                  </div> */}
                  <Button className="bg-green-600 hover:bg-green-700">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Enquire Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
