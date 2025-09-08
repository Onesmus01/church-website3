"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Quote, Star, Heart } from "lucide-react"
import Image from "next/image"
import { AnimatedSection } from "@/components/animated-section"
import { StaggeredCards } from "@/components/staggered-cards"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Church Member since 2018",
    content:
      "Grace Community Church has become our second home. The warmth and love we've experienced here is truly life-changing.",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60&text=SJ",
  },
  {
    name: "Michael Chen",
    role: "Youth Pastor",
    content:
      "Watching young people grow in their faith and find their purpose here brings me incredible joy every single day.",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60&text=MC",
  },
  {
    name: "Emma Rodriguez",
    role: "Small Group Leader",
    content: "The community support during difficult times showed me what true Christian love looks like in action.",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60&text=ER",
  },
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4">
          <Quote className="h-24 w-24 text-primary transform rotate-12" />
        </div>
        <div className="absolute bottom-1/4 right-1/4">
          <Quote className="h-16 w-16 text-primary transform -rotate-12" />
        </div>
      </div>

      <div className="container relative">
        <AnimatedSection animation="fadeInUp">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 bg-background/80 backdrop-blur-sm">
              <Heart className="h-3 w-3 mr-1" />
              Testimonials
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Hear from Our <span className="text-primary">Church Family</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Real stories from real people whose lives have been touched by God's love in our community
            </p>
            <div className="h-1 w-16 bg-primary mx-auto mt-4 rounded-full" />
          </div>
        </AnimatedSection>

        <StaggeredCards className="grid md:grid-cols-3 gap-8" staggerDelay={150}>
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="relative overflow-hidden border-primary/10 hover:border-primary/20 transition-all duration-300 hover:shadow-lg group"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-primary/50" />
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="flex text-primary">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
                <Quote className="h-8 w-8 text-primary/20 mb-4" />
                <p className="text-muted-foreground mb-6 italic leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    width={48}
                    height={48}
                    className="rounded-full mr-4 border-2 border-primary/20"
                  />
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </StaggeredCards>
      </div>
    </section>
  )
}
