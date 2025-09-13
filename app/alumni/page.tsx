import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"

export default function AlumniPage() {
  const alumni = [
    {
      name: "Ananya Verma",
      achievement: "AIR 112 - JEE Advanced",
      placement: "IIT Bombay, Computer Science",
      image: "/alumni-1.jpg",
    },
    {
      name: "Rahul Mehta",
      achievement: "NEET Top 100",
      placement: "AIIMS Delhi, MBBS",
      image: "/alumni-2.jpg",
    },
    {
      name: "Ishita Roy",
      achievement: "JEE Main 99.6 Percentile",
      placement: "IIT Delhi, Electrical Engineering",
      image: "/alumni-3.jpg",
    },
    {
      name: "Vivek Sharma",
      achievement: "AIR 58 - JEE Advanced",
      placement: "IIT Kanpur, Mechanical Engineering",
      image: "/alumni-4.jpg",
    },
    {
      name: "Neha Gupta",
      achievement: "NEET AIR 210",
      placement: "Maulana Azad Medical College, MBBS",
      image: "/alumni-5.jpg",
    },
    {
      name: "Arun Nair",
      achievement: "JEE Main 99.8 Percentile",
      placement: "IIT Madras, Aerospace Engineering",
      image: "/alumni-6.jpg",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Our Alumni</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A glimpse of our alumni who have achieved excellence in competitive exams and academics.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {alumni.map((alumnus, idx) => (
            <Card key={idx} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <Image
                  src={alumnus.image || "/placeholder.svg"}
                  alt={alumnus.name}
                  width={240}
                  height={240}
                  className="rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl font-bold mb-1">{alumnus.name}</h3>
                <Badge className="mb-2">{alumnus.placement}</Badge>
                <p className="text-sm text-gray-600">{alumnus.achievement}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
