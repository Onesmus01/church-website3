"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Play, Download, Share2, Clock, Calendar, Eye } from "lucide-react"
import Image from "next/image"

export function SermonCard({ title, speaker, date, duration, thumbnail, isNew }) {
  return (
    <Card className="group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 bg-white/95 hover:scale-105">
      <div className="relative">
        <Image
          src={thumbnail || "/placeholder-78q40.png"}
          alt={title}
          width={400}
          height={200}
          className="w-full h-40 sm:h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        {isNew && (
          <Badge className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-red-500 hover:bg-red-500 text-xs sm:text-sm animate-pulse">
            New
          </Badge>
        )}

        <Button
          size="sm"
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm border-white/30 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"
          variant="outline"
        >
          <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
          Play
        </Button>

        <div className="absolute bottom-2 sm:bottom-3 right-2 sm:right-3 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1">
          <span className="text-white text-xs font-medium">{duration}</span>
        </div>

        <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3 flex items-center space-x-1 bg-black/60 backdrop-blur-sm rounded-full px-2 py-1">
          <Eye className="h-3 w-3 text-white" />
          <span className="text-white text-xs">1.2k</span>
        </div>
      </div>

      <CardContent className="p-4 sm:p-6">
        <div className="space-y-3 sm:space-y-4">
          <div>
            <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-1 sm:mb-2 group-hover:text-blue-600 transition-colors leading-tight">
              {title}
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground">by {speaker}</p>
          </div>

          <div className="flex items-center text-xs sm:text-sm text-muted-foreground space-x-3 sm:space-x-4">
            <div className="flex items-center">
              <Calendar className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
              {date}
            </div>
            <div className="flex items-center">
              <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
              {duration}
            </div>
          </div>

          <div className="flex space-x-1 sm:space-x-2">
            <Button
              size="sm"
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:scale-105 transition-all duration-300 h-8 sm:h-9 text-xs sm:text-sm"
            >
              <Play className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
              Watch
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="hover:scale-110 transition-transform duration-300 h-8 w-8 sm:h-9 sm:w-9 p-0 bg-transparent"
            >
              <Download className="h-3 w-3 sm:h-4 sm:w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="hover:scale-110 transition-transform duration-300 h-8 w-8 sm:h-9 sm:w-9 p-0 bg-transparent"
            >
              <Share2 className="h-3 w-3 sm:h-4 sm:w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
