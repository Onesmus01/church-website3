"use client"

import { useEffect, useState } from "react"

export function ParallaxSection({ children, className = "" }) {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div
      className={className}
      style={{
        transform: `translateY(${scrollY * 0.1}px)`,
      }}
    >
      {children}
    </div>
  )
}
