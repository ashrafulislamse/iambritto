"use client"

import { useEffect, useRef, useState } from "react"

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [variant, setVariant] = useState<"default" | "expand" | "drag" | "hide">(
    "default",
  )
  const [label, setLabel] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    setEnabled(isFinePointer)
    if (!isFinePointer) return

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ring = { x: mouse.x, y: mouse.y }
    let raf = 0

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mouse.x}px, ${mouse.y}px) translate(-50%, -50%)`
      }
    }

    const tick = () => {
      ring.x += (mouse.x - ring.x) * 0.18
      ring.y += (mouse.y - ring.y) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    window.addEventListener("mousemove", onMove)

    // Hover detection via event delegation
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target) return
      if (target.closest("[data-cursor='drag']")) {
        setVariant("drag")
        setLabel("DRAG")
      } else if (target.closest("[data-cursor='button']")) {
        setVariant("hide")
        setLabel(null)
      } else if (target.closest("[data-cursor='link'], a, button")) {
        setVariant("expand")
        setLabel(null)
      } else {
        setVariant("default")
        setLabel(null)
      }
    }

    document.addEventListener("mouseover", onOver)

    return () => {
      window.removeEventListener("mousemove", onMove)
      document.removeEventListener("mouseover", onOver)
      cancelAnimationFrame(raf)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div
        ref={ringRef}
        className={`cursor-ring ${variant === "expand" ? "expand" : ""} ${
          variant === "hide" ? "hide" : ""
        } ${variant === "drag" ? "expand" : ""}`}
        aria-hidden="true"
      >
        {label && (
          <div
            className="absolute inset-0 flex items-center justify-center text-[9px] tracking-[0.3em] text-[#C9A227] font-medium"
            style={{ animation: "spin-slow 6s linear infinite" }}
          >
            {label}
          </div>
        )}
      </div>
    </>
  )
}
