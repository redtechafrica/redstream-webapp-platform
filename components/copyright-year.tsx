"use client"

import { useEffect, useRef } from "react"

// The page HTML is prerendered, so its year can be older than today's.
// The visitor's own clock corrects it as soon as the page loads.
export default function CopyrightYear() {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (ref.current) ref.current.textContent = String(new Date().getFullYear())
  }, [])

  return (
    <span ref={ref} suppressHydrationWarning>
      {new Date().getFullYear()}
    </span>
  )
}
