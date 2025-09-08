"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Quote, Star, ChevronLeft, ChevronRight, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useState, useEffect } from "react"
import { AnimatedSection } from "@/components/animated-section"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Church Member since 2020",
    content:
      "Faith Community has become our second home. The warmth, love, and genuine care we've experienced here has been absolutely life-changing for our entire family.",
    rating: 5,
    image: "/placeholder-78q40.png",
  },
  {
    name: "Michael Chen",
    role: "Youth Pastor",
    content:
      "Watching young people discover their purpose and grow in their faith brings me incredible joy every single day. This community is truly special.",
    rating: 5,
    image: "/placeholder-78q40.png",
  },
  {
    name: "Emma Rodriguez",
    role: "Small Group Leader",
    content:
      "The support and love shown during our family's difficult times demonstrated what true Christian community looks like. We're forever grateful.",
    rating: 5,
    image: "/placeholder-78q40.png",
  },
  {
    name: "David Thompson",
    role: "Worship Team Member",
    content:
      "Being part of the worship team has allowed me to use my gifts to serve God and help others connect with Him in a meaningful way.",
    rating: 5,
    image: "/placeholder-78q40.png",
  },
]

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 relative overflow-hidden">
      {/* Enhanced decorative background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4">
          <Quote className="h-24 w-24 sm:h-32 sm:w-32 md:h-40 md:w-40 text-blue-600 transform rotate-12 animate-pulse" />
        </div>
        <div className="absolute bottom-1/4 right-1/4">
          <Quote className="h-16 w-16 sm:h-24 sm:w-24 md:h-32 md:w-32 text-purple-600 transform -rotate-12 animate-pulse delay-1000" />
        </div>
      </div>

      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative">
        <AnimatedSection animation="fadeInUp">
          <div className="text-center mb-8 sm:mb-12 md:mb-16 lg:mb-20">
            <Badge
              variant="outline"
              className="mb-3 sm:mb-4 md:mb-6 bg-white/90 backdrop-blur-sm border-blue-200 text-xs sm:text-sm md:text-base px-3 sm:px-4 py-1.5 sm:py-2 hover:scale-105 transition-transform duration-300"
            >
              <Heart className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 text-blue-600" />
              Testimonials
            </Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-3 sm:mb-4 md:mb-6">
              Hear from Our <span className="text-blue-600">Church Family</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed px-4">
              Real stories from real people whose lives have been transformed by God's love
            </p>
            <div className="h-1 w-16 sm:w-20 md:w-24 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mt-3 sm:mt-4 md:mt-6 rounded-full" />
          </div>
        </AnimatedSection>

        <div className="relative max-w-5xl mx-auto">
          <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-sm overflow-hidden hover:shadow-3xl transition-shadow duration-500">
            <CardContent className="p-6 sm:p-8 md:p-10 lg:p-12">
              <div className="text-center">
                <Quote className="h-12 w-12 sm:h-16 sm:w-16 md:h-20 md:w-20 text-blue-600/20 mx-auto mb-4 sm:mb-6 md:mb-8" />

                <div className="flex justify-center mb-4 sm:mb-6">
                  <div className="flex text-yellow-400">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 fill-current" />
                    ))}
                  </div>
                </div>

                <blockquote className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium text-gray-900 mb-6 sm:mb-8 leading-relaxed italic">
                  "{testimonials[currentIndex].content}"
                </blockquote>

                <div className="flex items-center justify-center space-x-3 sm:space-x-4">
                  <Image
                    src={testimonials[currentIndex].image || "/placeholder-78q40.png"}
                    alt={testimonials[currentIndex].name}
                    width={80}
                    height={80}
                    className="rounded-full border-4 border-blue-200 w-16 h-16 sm:w-20 sm:h-20 object-cover"
                  />
                  <div className="text-left">
                    <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-900">
                      {testimonials[currentIndex].name}
                    </p>
                    <p className="text-sm sm:text-base text-muted-foreground">{testimonials[currentIndex].role}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Enhanced Navigation */}
          <div className="flex justify-center items-center space-x-3 sm:space-x-4 mt-6 sm:mt-8">
            <Button
              variant="outline"
              size="sm"
              onClick={prevTestimonial}
              className="bg-white/90 backdrop-blur-sm hover:bg-white hover:scale-110 transition-all duration-300 h-8 w-8 sm:h-10 sm:w-10 p-0"
            >
              <ChevronLeft className="h-3 w-3 sm:h-4 sm:w-4" />
            </Button>

            <div className="flex space-x-1 sm:space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index)
                    setIsAutoPlaying(false)
                  }}
                  className={`h-2 sm:h-3 rounded-full transition-all duration-300 hover:scale-125 ${
                    index === currentIndex ? "bg-blue-600 w-6 sm:w-8" : "bg-gray-300 hover:bg-gray-400 w-2 sm:w-3"
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={nextTestimonial}
              className="bg-white/90 backdrop-blur-sm hover:bg-white hover:scale-110 transition-all duration-300 h-8 w-8 sm:h-10 sm:w-10 p-0"
            >
              <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
