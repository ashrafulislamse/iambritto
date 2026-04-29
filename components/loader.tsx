"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

const NAME = "BRITTO"

export function Loader() {
  const [stage, setStage] = useState<"letters" | "line" | "tear" | "done">(
    "letters",
  )
  const [progress, setProgress] = useState(0)
  const [show, setShow] = useState(true)

  useEffect(() => {
    // Progress simulation
    const start = Date.now()
    const duration = 1800
    const interval = setInterval(() => {
      const elapsed = Date.now() - start
      const pct = Math.min(100, (elapsed / duration) * 100)
      setProgress(pct)
      if (pct >= 100) clearInterval(interval)
    }, 16)

    // Stage timing
    const t1 = setTimeout(() => setStage("line"), 700)
    const t2 = setTimeout(() => setStage("tear"), 1200)
    const t3 = setTimeout(() => setStage("done"), 1900)
    const t4 = setTimeout(() => setShow(false), 2200)

    return () => {
      clearInterval(interval)
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      clearTimeout(t4)
    }
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[9000] pointer-events-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Top half */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-1/2 bg-[#09080A] flex items-end justify-center pb-4"
            animate={
              stage === "tear" || stage === "done"
                ? { y: "-100%" }
                : { y: 0 }
            }
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="relative">
              <div className="flex items-end justify-center overflow-hidden">
                {NAME.split("").map((letter, i) => (
                  <motion.span
                    key={i}
                    className="font-display text-[clamp(64px,14vw,180px)] leading-none text-[#EDE8DC] inline-block"
                    initial={{ y: -200, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: i * 0.08,
                      duration: 0.7,
                      ease: [0.34, 1.56, 0.64, 1],
                    }}
                    style={{ paddingInline: "0.02em" }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </div>

              {/* Gold underline */}
              <motion.div
                className="absolute -bottom-2 left-0 right-0 h-px bg-[#C9A227] origin-left"
                initial={{ scaleX: 0 }}
                animate={
                  stage === "line" || stage === "tear" || stage === "done"
                    ? { scaleX: 1 }
                    : { scaleX: 0 }
                }
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
          </motion.div>

          {/* Bottom half */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#09080A]"
            animate={
              stage === "tear" || stage === "done"
                ? { y: "100%" }
                : { y: 0 }
            }
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          />

          {/* Progress bar */}
          <motion.div
            className="fixed bottom-0 left-0 right-0 h-px bg-[#1A1825] z-[9001]"
            animate={
              stage === "tear" || stage === "done"
                ? { opacity: 0 }
                : { opacity: 1 }
            }
          >
            <motion.div
              className="h-full bg-[#C9A227] origin-left"
              style={{ width: `${progress}%` }}
            />
          </motion.div>

          {/* Loading label */}
          <motion.div
            className="fixed bottom-4 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] text-[#8A8274] uppercase z-[9001]"
            animate={
              stage === "tear" || stage === "done"
                ? { opacity: 0 }
                : { opacity: 1 }
            }
          >
            {Math.floor(progress)}%
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
