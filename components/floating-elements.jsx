"use client"

export function FloatingElements() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Floating Orbs */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-blue-400/30 rounded-full animate-ping"></div>
      <div className="absolute top-3/4 right-1/4 w-1 h-1 sm:w-2 sm:h-2 md:w-3 md:h-3 bg-purple-400/30 rounded-full animate-ping delay-1000"></div>
      <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 md:w-3.5 md:h-3.5 bg-pink-400/30 rounded-full animate-ping delay-2000"></div>

      {/* Floating Shapes */}
      <div className="absolute top-1/2 right-1/3 w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 border border-blue-200/20 rounded-full animate-spin-slow"></div>
      <div className="absolute bottom-1/3 left-1/2 w-6 h-6 sm:w-10 sm:h-10 md:w-12 md:h-12 border border-purple-200/20 rounded-lg animate-bounce-slow"></div>

      {/* Gradient Blobs */}
      <div className="absolute top-0 left-0 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-gradient-to-br from-blue-100/10 to-purple-100/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 bg-gradient-to-br from-purple-100/10 to-pink-100/10 rounded-full blur-3xl animate-float-delayed"></div>
    </div>
  )
}
