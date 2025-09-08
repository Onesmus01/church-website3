"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  Mail,
  Heart,
  Users,
  BookOpen,
  Music,
  Cross,
  ChevronRight,
  Play,
  Download,
  Share2,
  Star,
  ArrowRight,
  CheckCircle,
  Globe,
  Headphones,
  Sparkles,
  Shield,
  Award,
  Zap,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { VideoHero } from "@/components/video-hero"
import { AnimatedSection } from "@/components/animated-section"
import { StaggeredCards } from "@/components/staggered-cards"
import { AnimatedCounter } from "@/components/animated-counter"
import { TestimonialCarousel } from "@/components/testimonial-carousel"
import { SermonCard } from "@/components/sermon-card"
import { MobileMenu } from "@/components/mobile-menu"
import { FloatingElements } from "@/components/floating-elements"
import { ParallaxSection } from "@/components/parallax-section"

export default function ChurchWebsite() {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden relative">
      {/* Floating Background Elements */}
      <FloatingElements />

      {/* Ultra-Enhanced Header */}
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-white/95 dark:bg-gray-900/95 backdrop-blur-3xl supports-[backdrop-filter]:bg-white/80 dark:supports-[backdrop-filter]:bg-gray-900/80 shadow-2xl transition-all duration-300">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex h-14 sm:h-16 md:h-18 lg:h-20 items-center justify-between">
            {/* Enhanced Logo */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-xl blur-sm opacity-75 group-hover:opacity-100 group-hover:blur-md transition-all duration-500 animate-pulse"></div>
                <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-1.5 sm:p-2 md:p-2.5 rounded-xl shadow-2xl group-hover:scale-110 transition-transform duration-300">
                  <Cross className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 lg:h-7 lg:w-7 xl:h-8 xl:w-8 text-white" />
                </div>
              </div>
              <div className="hidden xs:block">
                <span className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Faith Community
                </span>
                <p className="text-xs text-muted-foreground hidden sm:block lg:text-sm">Where Lives Are Transformed</p>
              </div>
              <div className="xs:hidden">
                <span className="text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Faith
                </span>
              </div>
            </div>

            {/* Enhanced Desktop Navigation */}
            <nav className="hidden xl:flex items-center space-x-6 2xl:space-x-8">
              {["Home", "About", "Services", "Sermons", "Ministries", "Events", "Contact"].map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 relative group px-2 py-1 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-950/50"
                >
                  {item}
                  <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 group-hover:w-full transition-all duration-300"></span>
                </Link>
              ))}
            </nav>

            {/* Enhanced Action Buttons */}
            <div className="flex items-center space-x-1 sm:space-x-2 md:space-x-3">
              <Button
                variant="outline"
                size="sm"
                className="hidden sm:flex bg-transparent border-blue-200 hover:bg-blue-50 dark:border-blue-800 dark:hover:bg-blue-950/50 text-xs md:text-sm px-2 md:px-3 h-8 md:h-9 hover:scale-105 transition-all duration-300"
              >
                <Headphones className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2" />
                <span className="hidden md:inline">Listen Live</span>
                <span className="md:hidden">Live</span>
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 text-xs md:text-sm px-2 md:px-4 h-8 md:h-9">
                <span className="hidden sm:inline">Join Us</span>
                <span className="sm:hidden">Join</span>
                <Sparkles className="h-3 w-3 md:h-4 md:w-4 ml-1 md:ml-2" />
              </Button>
              <MobileMenu />
            </div>
          </div>
        </div>
      </header>

      {/* Ultra-Enhanced Video Hero Section */}
      <VideoHero />

      {/* Ultra-Enhanced Quick Stats with Parallax */}
      <ParallaxSection className="py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28">
        <section className="bg-gradient-to-br from-blue-50/90 via-purple-50/60 to-pink-50/90 dark:from-blue-950/30 dark:via-purple-950/20 dark:to-pink-950/30 relative overflow-hidden">
          {/* Enhanced Floating Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-5 left-5 sm:top-10 sm:left-10 w-16 h-16 sm:w-20 sm:h-20 md:w-32 md:h-32 lg:w-40 lg:h-40 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute bottom-5 right-5 sm:bottom-10 sm:right-10 w-20 h-20 sm:w-24 sm:h-24 md:w-40 md:h-40 lg:w-48 lg:h-48 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-gradient-to-r from-green-400/10 to-blue-400/10 rounded-full blur-2xl animate-pulse delay-2000"></div>
          </div>

          <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative">
            <AnimatedSection animation="fadeInUp">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 lg:gap-8">
                {[
                  { number: 2500, suffix: "+", label: "Active Members", color: "blue", icon: Users },
                  { number: 15, suffix: "+", label: "Years Serving", color: "purple", icon: Clock },
                  { number: 50, suffix: "+", label: "Ministries", color: "green", icon: Heart },
                  { number: 1000, suffix: "+", label: "Lives Changed", color: "orange", icon: Star },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="text-center group hover:scale-105 hover:-translate-y-2 transition-all duration-500 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-2xl p-3 sm:p-4 md:p-6 lg:p-8 shadow-lg hover:shadow-2xl border border-white/30 hover:border-white/50"
                  >
                    <div
                      className={`inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 bg-gradient-to-r from-${stat.color}-500 to-${stat.color}-600 rounded-2xl mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}
                    >
                      <stat.icon className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 lg:h-8 lg:w-8 xl:h-10 xl:w-10 text-white" />
                    </div>
                    <div
                      className={`text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-${stat.color}-600 mb-1 sm:mb-2`}
                    >
                      <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                    </div>
                    <p className="text-xs sm:text-sm md:text-base lg:text-lg text-muted-foreground font-medium leading-tight">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>
      </ParallaxSection>

      {/* Ultra-Enhanced Service Times */}
      <section id="services" className="py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-blue-950/10 dark:via-purple-950/10 dark:to-pink-950/10" />

        {/* Ultra-Enhanced Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-40 h-40 sm:w-60 sm:h-60 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 sm:w-36 sm:h-36 md:w-48 md:h-48 bg-gradient-to-r from-green-400/10 to-teal-400/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center mb-8 sm:mb-12 md:mb-16 lg:mb-20 xl:mb-24">
              <Badge
                variant="outline"
                className="mb-3 sm:mb-4 md:mb-6 bg-white/90 backdrop-blur-sm border-blue-200 text-xs sm:text-sm md:text-base px-3 sm:px-4 py-1.5 sm:py-2 hover:scale-105 transition-transform duration-300"
              >
                <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 text-blue-600" />
                Worship With Us
              </Badge>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold mb-3 sm:mb-4 md:mb-6 leading-tight">
                Join Us This{" "}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Sunday
                </span>
              </h2>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed px-4">
                Experience powerful worship, inspiring messages, and genuine community in our beautiful sanctuary
              </p>
              <div className="h-1 w-12 sm:w-16 md:w-20 lg:w-24 xl:w-28 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mx-auto mt-3 sm:mt-4 md:mt-6 rounded-full" />
            </div>
          </AnimatedSection>

          <StaggeredCards
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-7xl mx-auto"
            staggerDelay={200}
          >
            {[
              {
                time: "8:30 AM",
                title: "Early Service",
                description: "Traditional Worship",
                icon: Clock,
                color: "blue",
                popular: false,
              },
              {
                time: "10:30 AM",
                title: "Main Service",
                description: "Contemporary Worship",
                icon: Music,
                color: "purple",
                popular: true,
              },
              {
                time: "6:00 PM",
                title: "Evening Service",
                description: "Intimate Gathering",
                icon: Heart,
                color: "pink",
                popular: false,
              },
            ].map((service, index) => (
              <Card
                key={index}
                className={`relative overflow-hidden border-0 shadow-xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group ${
                  service.popular ? "scale-105 lg:scale-110 ring-2 ring-purple-200 dark:ring-purple-800" : ""
                }`}
              >
                <div
                  className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-${service.color}-500 to-${service.color}-600`}
                />

                {service.popular && (
                  <div className="absolute -top-3 -right-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs sm:text-sm px-2 sm:px-3 py-1 rounded-full font-semibold shadow-lg animate-bounce">
                    Most Popular
                  </div>
                )}

                <CardHeader className="text-center pb-3 sm:pb-4 pt-4 sm:pt-6 md:pt-8">
                  <div
                    className={`mx-auto mb-3 sm:mb-4 md:mb-6 p-2 sm:p-3 md:p-4 bg-gradient-to-br from-${service.color}-500 to-${service.color}-600 rounded-2xl w-fit group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}
                  >
                    <service.icon className="h-6 w-6 sm:h-8 sm:w-8 md:h-10 md:w-10 text-white" />
                  </div>
                  <CardTitle className="text-lg sm:text-xl md:text-2xl mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-sm sm:text-base md:text-lg">{service.description}</CardDescription>
                </CardHeader>

                <CardContent className="text-center pb-4 sm:pb-6 md:pb-8">
                  <p className={`text-2xl sm:text-3xl md:text-4xl font-bold text-${service.color}-600 mb-2`}>
                    {service.time}
                  </p>
                  <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base">Every Sunday</p>
                  <Button
                    className={`w-full ${
                      service.popular
                        ? "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg hover:shadow-xl"
                        : "bg-transparent border-2 border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800"
                    } transition-all duration-300 hover:scale-105 h-10 sm:h-11 md:h-12 text-sm sm:text-base`}
                  >
                    {service.popular ? (
                      <>
                        <Play className="h-4 w-4 mr-2" />
                        Join Live Stream
                      </>
                    ) : (
                      "Learn More"
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </StaggeredCards>
        </div>
      </section>

      {/* Ultra-Enhanced About Section */}
      <section id="about" className="py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 relative overflow-hidden">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 lg:gap-20 xl:gap-24 items-center">
            <AnimatedSection animation="fadeInLeft">
              <div className="relative group">
                <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500" />
                <div className="relative">
                  <Image
                    src="/church-interior-warm-lighting.png"
                    alt="Church Community"
                    width={800}
                    height={600}
                    className="rounded-2xl shadow-2xl w-full h-auto group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-2xl" />

                  {/* Enhanced Floating Quote Card */}
                  <div className="absolute bottom-3 sm:bottom-4 md:bottom-6 left-3 sm:left-4 md:left-6 right-3 sm:right-4 md:right-6">
                    <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm rounded-xl p-3 sm:p-4 md:p-6 shadow-xl border border-white/20 hover:scale-105 transition-transform duration-300">
                      <p className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        "A place where everyone belongs"
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 fill-current" />
                          ))}
                        </div>
                        <span className="text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-400">
                          4.9/5 from our community
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fadeInRight" delay={300} className="space-y-4 sm:space-y-6 md:space-y-8">
              <div>
                <Badge
                  variant="outline"
                  className="mb-3 sm:mb-4 md:mb-6 bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs sm:text-sm md:text-base px-3 sm:px-4 py-1 sm:py-2 hover:scale-105 transition-transform duration-300"
                >
                  <BookOpen className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  Our Story
                </Badge>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold mb-3 sm:mb-4 md:mb-6 leading-tight">
                  Building{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Community
                  </span>
                  ,<br />
                  Changing{" "}
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Lives
                  </span>
                </h2>
                <div className="h-1 w-16 sm:w-20 md:w-24 lg:w-28 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full mb-4 sm:mb-6 md:mb-8" />
              </div>

              <div className="space-y-3 sm:space-y-4 md:space-y-6">
                <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-muted-foreground leading-relaxed">
                  For over 15 years, Faith Community Church has been a beacon of hope and transformation in our city. We
                  believe in the life-changing power of God's love and are passionate about sharing that love with
                  everyone who walks through our doors.
                </p>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-muted-foreground leading-relaxed">
                  Our mission is clear: to love God wholeheartedly, love people unconditionally, and serve our community
                  sacrificially. We're not perfect, but we're a family growing together in faith, hope, and love.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                {[
                  {
                    icon: CheckCircle,
                    title: "Biblical Teaching",
                    description: "Grounded in Scripture, relevant for today",
                    color: "blue",
                  },
                  {
                    icon: Heart,
                    title: "Genuine Community",
                    description: "Real relationships, authentic connections",
                    color: "purple",
                  },
                  {
                    icon: Shield,
                    title: "Safe Environment",
                    description: "A welcoming space for all families",
                    color: "green",
                  },
                  {
                    icon: Award,
                    title: "Excellence in Worship",
                    description: "Inspiring services that touch hearts",
                    color: "orange",
                  },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className={`bg-gradient-to-br from-${feature.color}-50 to-${feature.color}-100 dark:from-${feature.color}-950/20 dark:to-${feature.color}-900/20 p-3 sm:p-4 md:p-6 rounded-2xl border border-${feature.color}-200/50 dark:border-${feature.color}-800/50 hover:scale-105 hover:-translate-y-1 transition-all duration-300 group`}
                  >
                    <feature.icon
                      className={`h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-${feature.color}-600 mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300`}
                    />
                    <h3 className="font-semibold text-sm sm:text-base md:text-lg mb-1 sm:mb-2">{feature.title}</h3>
                    <p className="text-xs sm:text-sm md:text-base text-muted-foreground">{feature.description}</p>
                  </div>
                ))}
              </div>

              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 h-auto shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 w-full sm:w-auto"
              >
                Discover Our Story
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Ultra-Enhanced Latest Sermons */}
      <section
        id="sermons"
        className="py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-950/50 dark:via-blue-950/20 dark:to-purple-950/20 relative overflow-hidden"
      >
        {/* Enhanced Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 sm:top-20 left-10 sm:left-20 w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute bottom-10 sm:bottom-20 right-10 sm:right-20 w-40 h-40 sm:w-60 sm:h-60 md:w-72 md:h-72 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 sm:w-36 sm:h-36 md:w-48 md:h-48 bg-gradient-to-r from-green-400/10 to-teal-400/10 rounded-full blur-xl animate-pulse delay-2000"></div>
        </div>

        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center mb-8 sm:mb-12 md:mb-16 lg:mb-20 xl:mb-24">
              <Badge
                variant="outline"
                className="mb-3 sm:mb-4 md:mb-6 text-xs sm:text-sm md:text-base px-3 sm:px-4 py-1.5 sm:py-2 hover:scale-105 transition-transform duration-300"
              >
                <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Latest Messages
              </Badge>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold mb-3 sm:mb-4 md:mb-6">
                Recent{" "}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Sermons
                </span>
              </h2>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed px-4">
                Inspiring messages that will strengthen your faith and transform your life journey
              </p>
            </div>
          </AnimatedSection>

          <StaggeredCards
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
            staggerDelay={150}
          >
            <SermonCard
              title="Walking in Faith"
              speaker="Pastor John Smith"
              date="December 15, 2024"
              duration="45 min"
              thumbnail="/placeholder-78q40.png"
              isNew={true}
            />
            <SermonCard
              title="The Power of Prayer"
              speaker="Pastor Sarah Johnson"
              date="December 8, 2024"
              duration="38 min"
              thumbnail="/placeholder-78q40.png"
            />
            <SermonCard
              title="Love in Action"
              speaker="Pastor Mike Davis"
              date="December 1, 2024"
              duration="42 min"
              thumbnail="/placeholder-78q40.png"
            />
          </StaggeredCards>

          <AnimatedSection animation="fadeInUp" delay={600}>
            <div className="text-center mt-6 sm:mt-8 md:mt-12">
              <Button
                variant="outline"
                size="lg"
                className="text-sm sm:text-base md:text-lg px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 h-auto bg-transparent hover:bg-blue-50 dark:hover:bg-blue-950/50 border-2 hover:scale-105 transition-all duration-300"
              >
                View All Sermons
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Ultra-Enhanced Testimonials */}
      <TestimonialCarousel />

      {/* Ultra-Enhanced Ministries Section */}
      <section id="ministries" className="py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-blue-950/10 dark:via-purple-950/10 dark:to-pink-950/10" />

        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center mb-8 sm:mb-12 md:mb-16 lg:mb-20 xl:mb-24">
              <Badge
                variant="outline"
                className="mb-3 sm:mb-4 md:mb-6 bg-white/90 backdrop-blur-sm text-xs sm:text-sm md:text-base px-3 sm:px-4 py-1.5 sm:py-2 hover:scale-105 transition-transform duration-300"
              >
                <Users className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Get Involved
              </Badge>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold mb-3 sm:mb-4 md:mb-6">
                Find Your{" "}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Purpose
                </span>
              </h2>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed px-4">
                Discover meaningful ways to connect, grow, and make a difference in our community
              </p>
              <div className="h-1 w-12 sm:w-16 md:w-20 lg:w-24 xl:w-28 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mx-auto mt-3 sm:mt-4 md:mt-6 rounded-full" />
            </div>
          </AnimatedSection>

          <StaggeredCards
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
            staggerDelay={100}
          >
            {[
              {
                icon: Users,
                title: "Small Groups",
                description: "Connect with others in intimate Bible study and fellowship",
                color: "blue",
                members: "150+ members",
              },
              {
                icon: Heart,
                title: "Children's Ministry",
                description: "Nurturing the next generation in faith and love",
                color: "pink",
                members: "200+ kids",
              },
              {
                icon: Music,
                title: "Worship Team",
                description: "Use your musical gifts to lead others in worship",
                color: "purple",
                members: "25+ musicians",
              },
              {
                icon: BookOpen,
                title: "Bible Study",
                description: "Deepen your understanding of God's Word",
                color: "green",
                members: "100+ students",
              },
              {
                icon: Globe,
                title: "Missions",
                description: "Serve communities locally and around the world",
                color: "orange",
                members: "50+ missionaries",
              },
              {
                icon: Zap,
                title: "Youth Ministry",
                description: "Empowering teenagers to live out their faith",
                color: "indigo",
                members: "80+ teens",
              },
            ].map((ministry, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden border-0 shadow-lg bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 hover:scale-105"
              >
                <div
                  className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-${ministry.color}-500 to-${ministry.color}-600`}
                />

                <CardHeader className="pb-3 sm:pb-4 pt-4 sm:pt-6">
                  <div
                    className={`mb-3 sm:mb-4 p-2 sm:p-3 md:p-4 bg-gradient-to-br from-${ministry.color}-500 to-${ministry.color}-600 rounded-xl w-fit group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}
                  >
                    <ministry.icon className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-white" />
                  </div>
                  <CardTitle className="text-base sm:text-lg md:text-xl mb-2">{ministry.title}</CardTitle>
                  <CardDescription className="text-xs sm:text-sm md:text-base leading-relaxed">
                    {ministry.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <span className="text-xs sm:text-sm text-muted-foreground">{ministry.members}</span>
                    <Badge variant="secondary" className="text-xs">
                      Active
                    </Badge>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full group-hover:bg-blue-50 dark:group-hover:bg-blue-950/50 bg-transparent hover:scale-105 transition-all duration-300 h-8 sm:h-9 text-xs sm:text-sm"
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </StaggeredCards>
        </div>
      </section>

      {/* Ultra-Enhanced Events Section */}
      <section
        id="events"
        className="py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-950/50 dark:via-blue-950/20 dark:to-purple-950/20"
      >
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <AnimatedSection animation="fadeInUp">
            <div className="text-center mb-8 sm:mb-12 md:mb-16 lg:mb-20 xl:mb-24">
              <Badge
                variant="outline"
                className="mb-3 sm:mb-4 md:mb-6 text-xs sm:text-sm md:text-base px-3 sm:px-4 py-1.5 sm:py-2 hover:scale-105 transition-transform duration-300"
              >
                <Calendar className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Upcoming Events
              </Badge>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold mb-3 sm:mb-4 md:mb-6">
                Join Our{" "}
                <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent">
                  Community
                </span>
              </h2>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-muted-foreground max-w-4xl mx-auto px-4">
                Stay connected through these special gatherings and activities
              </p>
            </div>
          </AnimatedSection>

          <StaggeredCards
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8"
            staggerDelay={150}
          >
            {[
              {
                title: "Christmas Eve Service",
                date: "Dec 24, 2024",
                time: "7:00 PM",
                location: "Main Sanctuary",
                type: "Special Service",
                color: "red",
                gradient: "from-red-500 to-pink-600",
              },
              {
                title: "New Year Prayer Night",
                date: "Dec 31, 2024",
                time: "10:00 PM",
                location: "Fellowship Hall",
                type: "Prayer Meeting",
                color: "blue",
                gradient: "from-blue-500 to-purple-600",
              },
              {
                title: "Youth Winter Retreat",
                date: "Jan 15-17, 2025",
                time: "All Weekend",
                location: "Mountain Lodge",
                type: "Retreat",
                color: "green",
                gradient: "from-green-500 to-teal-600",
              },
            ].map((event, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm hover:scale-105"
              >
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${event.gradient}`} />

                <CardHeader className="pt-4 sm:pt-6">
                  <div className="flex items-center justify-between mb-3">
                    <Badge
                      className={`bg-gradient-to-r ${event.gradient} text-white hover:opacity-90 text-xs sm:text-sm px-2 sm:px-3 py-1 hover:scale-105 transition-transform duration-300`}
                    >
                      {event.type}
                    </Badge>
                    <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-base sm:text-lg md:text-xl group-hover:text-blue-600 transition-colors leading-tight">
                    {event.title}
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                    <div className="flex items-center text-xs sm:text-sm text-muted-foreground">
                      <Calendar className="h-3 w-3 sm:h-4 sm:w-4 mr-2 flex-shrink-0" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center text-xs sm:text-sm text-muted-foreground">
                      <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-2 flex-shrink-0" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center text-xs sm:text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3 sm:h-4 sm:w-4 mr-2 flex-shrink-0" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <Button
                    className={`w-full bg-gradient-to-r ${event.gradient} hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl h-8 sm:h-9 md:h-10 text-xs sm:text-sm`}
                  >
                    Register Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </StaggeredCards>
        </div>
      </section>

      {/* Ultra-Enhanced Contact Section */}
      <section
        id="contact"
        className="py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-950/50 dark:via-blue-950/20 dark:to-purple-950/20"
      >
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 lg:gap-20 xl:gap-24">
            <AnimatedSection animation="fadeInLeft">
              <div>
                <Badge
                  variant="outline"
                  className="mb-3 sm:mb-4 md:mb-6 text-xs sm:text-sm md:text-base px-3 sm:px-4 py-1.5 sm:py-2 hover:scale-105 transition-transform duration-300"
                >
                  <Mail className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                  Get in Touch
                </Badge>
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold mb-3 sm:mb-4 md:mb-6 leading-tight">
                  We'd Love to{" "}
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Connect
                  </span>
                </h2>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-muted-foreground mb-6 sm:mb-8 md:mb-12 leading-relaxed">
                  Have questions about our church, want to schedule a visit, or need prayer? Don't hesitate to reach
                  out. We're here for you every step of the way.
                </p>

                <div className="space-y-4 sm:space-y-6 md:space-y-8">
                  {[
                    {
                      icon: MapPin,
                      title: "Visit Us",
                      content: "123 Faith Street, Hope City, HC 12345",
                      color: "blue",
                      gradient: "from-blue-500 to-blue-600",
                    },
                    {
                      icon: Phone,
                      title: "Call Us",
                      content: "(555) 123-4567",
                      color: "green",
                      gradient: "from-green-500 to-green-600",
                    },
                    {
                      icon: Mail,
                      title: "Email Us",
                      content: "hello@faithcommunity.org",
                      color: "purple",
                      gradient: "from-purple-500 to-purple-600",
                    },
                  ].map((contact, index) => (
                    <div key={index} className="flex items-center space-x-3 sm:space-x-4 md:space-x-6 group">
                      <div
                        className={`bg-gradient-to-br ${contact.gradient} p-2 sm:p-3 md:p-4 rounded-2xl shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                      >
                        <contact.icon className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm sm:text-base md:text-lg mb-1">{contact.title}</p>
                        <p className="text-xs sm:text-sm md:text-base text-muted-foreground">{contact.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fadeInRight" delay={200}>
              <Card className="border-0 shadow-2xl bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm overflow-hidden hover:shadow-3xl transition-shadow duration-500">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600" />

                <CardHeader className="pt-6 sm:pt-8">
                  <CardTitle className="text-lg sm:text-xl md:text-2xl">Send Us a Message</CardTitle>
                  <CardDescription className="text-xs sm:text-sm md:text-base">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-3 sm:space-y-4 md:space-y-6 pb-6 sm:pb-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="text-xs sm:text-sm font-medium mb-1 sm:mb-2 block">First Name</label>
                      <input
                        type="text"
                        className="w-full px-2 sm:px-3 md:px-4 py-2 sm:py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-800 text-xs sm:text-sm md:text-base hover:border-blue-300 focus:scale-105"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="text-xs sm:text-sm font-medium mb-1 sm:mb-2 block">Last Name</label>
                      <input
                        type="text"
                        className="w-full px-2 sm:px-3 md:px-4 py-2 sm:py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-800 text-xs sm:text-sm md:text-base hover:border-blue-300 focus:scale-105"
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-medium mb-1 sm:mb-2 block">Email</label>
                    <input
                      type="email"
                      className="w-full px-2 sm:px-3 md:px-4 py-2 sm:py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-800 text-xs sm:text-sm md:text-base hover:border-blue-300 focus:scale-105"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-medium mb-1 sm:mb-2 block">Phone (Optional)</label>
                    <input
                      type="tel"
                      className="w-full px-2 sm:px-3 md:px-4 py-2 sm:py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-800 text-xs sm:text-sm md:text-base hover:border-blue-300 focus:scale-105"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="text-xs sm:text-sm font-medium mb-1 sm:mb-2 block">Message</label>
                    <textarea
                      rows={4}
                      className="w-full px-2 sm:px-3 md:px-4 py-2 sm:py-3 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none bg-white dark:bg-gray-800 text-xs sm:text-sm md:text-base hover:border-blue-300 focus:scale-105"
                      placeholder="How can we help you?"
                    />
                  </div>
                  <Button className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-sm sm:text-base md:text-lg py-2 sm:py-3 md:py-4 h-auto shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                    Send Message
                    <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                  </Button>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Ultra-Enhanced Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10" />

        {/* Enhanced Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 sm:top-20 left-10 sm:left-20 w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute bottom-10 sm:bottom-20 right-10 sm:right-20 w-40 h-40 sm:w-60 sm:h-60 md:w-72 md:h-72 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative py-8 sm:py-12 md:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-12">
            {/* Enhanced Logo and Description */}
            <div className="space-y-3 sm:space-y-4 md:space-y-6 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-xl blur-sm opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-1.5 sm:p-2 rounded-xl shadow-lg">
                    <Cross className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white" />
                  </div>
                </div>
                <div>
                  <span className="text-base sm:text-lg md:text-xl font-bold">Faith Community</span>
                  <p className="text-xs text-gray-400 hidden sm:block">Where Lives Are Transformed</p>
                </div>
              </div>
              <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed">
                Building community, changing lives through the transformative love of Christ. Join us on this incredible
                journey of faith, hope, and love.
              </p>
              <div className="flex space-x-2 sm:space-x-3">
                {[Heart, Users, BookOpen, Share2].map((Icon, index) => (
                  <div
                    key={index}
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 hover:scale-110 transition-all duration-300 cursor-pointer group"
                  >
                    <Icon className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                ))}
              </div>
            </div>

            {/* Enhanced Quick Links */}
            <div>
              <h4 className="font-semibold text-sm sm:text-base md:text-lg mb-3 sm:mb-4 md:mb-6 flex items-center">
                <div className="w-1 h-4 sm:h-6 bg-gradient-to-b from-blue-600 via-purple-600 to-pink-600 rounded-full mr-2 sm:mr-3" />
                Quick Links
              </h4>
              <ul className="space-y-1 sm:space-y-2 md:space-y-3 text-xs sm:text-sm">
                {["About Us", "Service Times", "Ministries", "Events", "Sermons"].map((link, index) => (
                  <li key={index}>
                    <Link href="#" className="text-gray-300 hover:text-white transition-colors flex items-center group">
                      <ChevronRight className="h-3 w-3 mr-1 sm:mr-2 group-hover:translate-x-1 transition-transform duration-300" />
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Enhanced Ministries */}
            <div>
              <h4 className="font-semibold text-sm sm:text-base md:text-lg mb-3 sm:mb-4 md:mb-6 flex items-center">
                <div className="w-1 h-4 sm:h-6 bg-gradient-to-b from-blue-600 via-purple-600 to-pink-600 rounded-full mr-2 sm:mr-3" />
                Ministries
              </h4>
              <ul className="space-y-1 sm:space-y-2 md:space-y-3 text-xs sm:text-sm">
                {["Children's Ministry", "Youth Group", "Small Groups", "Worship Team", "Missions"].map(
                  (ministry, index) => (
                    <li key={index}>
                      <Link
                        href="#"
                        className="text-gray-300 hover:text-white transition-colors flex items-center group"
                      >
                        <ChevronRight className="h-3 w-3 mr-1 sm:mr-2 group-hover:translate-x-1 transition-transform duration-300" />
                        {ministry}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>

            {/* Enhanced Contact Info */}
            <div>
              <h4 className="font-semibold text-sm sm:text-base md:text-lg mb-3 sm:mb-4 md:mb-6 flex items-center">
                <div className="w-1 h-4 sm:h-6 bg-gradient-to-b from-blue-600 via-purple-600 to-pink-600 rounded-full mr-2 sm:mr-3" />
                Contact Info
              </h4>
              <div className="space-y-2 sm:space-y-3 md:space-y-4 text-xs sm:text-sm">
                <div className="flex items-start space-x-2 sm:space-x-3">
                  <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-blue-400 mt-1 flex-shrink-0" />
                  <div className="text-gray-300">
                    <p>123 Faith Street</p>
                    <p>Hope City, HC 12345</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Phone className="h-3 w-3 sm:h-4 sm:w-4 text-green-400 flex-shrink-0" />
                  <p className="text-gray-300">(555) 123-4567</p>
                </div>
                <div className="flex items-center space-x-2 sm:space-x-3">
                  <Mail className="h-3 w-3 sm:h-4 sm:w-4 text-purple-400 flex-shrink-0" />
                  <p className="text-gray-300">hello@faithcommunity.org</p>
                </div>
              </div>
            </div>
          </div>

          <Separator className="my-6 sm:my-8 md:my-12 bg-white/10" />

          <div className="flex flex-col sm:flex-row justify-between items-center text-xs sm:text-sm text-gray-400 space-y-3 sm:space-y-0">
            <p>&copy; {new Date().getFullYear()} Faith Community Church. All rights reserved.</p>
            <div className="flex items-center space-x-3 sm:space-x-4 md:space-x-6">
              <Link href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Button
                variant="outline"
                size="sm"
                className="border-white/20 text-white hover:bg-white hover:text-black bg-transparent text-xs sm:text-sm px-2 sm:px-3 md:px-4 h-7 sm:h-8 hover:scale-105 transition-all duration-300"
              >
                <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Download App
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
