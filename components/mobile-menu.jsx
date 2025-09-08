"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Cross, Heart, Users, BookOpen, Music, Calendar, Phone, Mail } from "lucide-react"
import Link from "next/link"

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)

  const menuItems = [
    { name: "Home", href: "#home", icon: Cross },
    { name: "About", href: "#about", icon: Heart },
    { name: "Services", href: "#services", icon: Music },
    { name: "Sermons", href: "#sermons", icon: BookOpen },
    { name: "Ministries", href: "#ministries", icon: Users },
    { name: "Events", href: "#events", icon: Calendar },
    { name: "Contact", href: "#contact", icon: Phone },
  ]

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="xl:hidden p-1.5 sm:p-2 h-8 w-8 sm:h-9 sm:w-9">
          <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-72 sm:w-80 bg-white/98 dark:bg-gray-900/98 backdrop-blur-xl border-l border-gray-200/50 dark:border-gray-800/50"
      >
        <SheetHeader className="pb-4 sm:pb-6">
          <SheetTitle className="flex items-center space-x-2 sm:space-x-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-xl blur-sm opacity-75"></div>
              <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-1.5 sm:p-2 rounded-xl">
                <Cross className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
            </div>
            <div>
              <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Faith Community
              </span>
              <p className="text-xs text-muted-foreground">Where Lives Are Transformed</p>
            </div>
          </SheetTitle>
        </SheetHeader>

        <nav className="space-y-1 sm:space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="flex items-center space-x-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-950/50 transition-all duration-300 group"
            >
              <div className="p-1.5 sm:p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg group-hover:scale-110 transition-transform duration-300">
                <item.icon className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
              </div>
              <span className="font-medium text-sm sm:text-base text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                {item.name}
              </span>
            </Link>
          ))}
        </nav>

        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200 dark:border-gray-800">
          <div className="space-y-2 sm:space-y-3">
            <Button className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 h-9 sm:h-10 text-sm sm:text-base">
              Join Us Sunday
            </Button>
            <Button variant="outline" className="w-full bg-transparent h-9 sm:h-10 text-sm sm:text-base">
              Watch Live Stream
            </Button>
          </div>

          <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200 dark:border-gray-800">
            <div className="flex items-center space-x-2 sm:space-x-3 text-xs sm:text-sm text-muted-foreground">
              <Phone className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>(555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3 text-xs sm:text-sm text-muted-foreground mt-2">
              <Mail className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>hello@faithcommunity.org</span>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
