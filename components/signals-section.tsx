"use client"

import type React from "react"

import { useRef, useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowRight, Check, X } from "lucide-react"
import { GridBeams } from "@/components/grid-beams"

gsap.registerPlugin(ScrollTrigger)

/* ── Specimens: each card shows a small piece of real interface (Interflect bento style) ── */

const specimenBox = "rounded-[10px] border border-border bg-background"

function SolverSpecimen() {
  return (
    <div className={cn(specimenBox, "w-full max-w-xs px-3 py-2.5 font-mono text-[11px] leading-relaxed")}>
      <p className="text-muted-foreground">$ npm test</p>
      <p className="flex items-center gap-1.5 text-coral line-through decoration-coral/60">
        <X className="h-3 w-3" aria-hidden="true" /> checkout total rounds wrong
      </p>
      <p className="flex items-center gap-1.5 text-accent-ink">
        <Check className="h-3 w-3" aria-hidden="true" /> 42 passing
      </p>
    </div>
  )
}

function DesignSpecimen() {
  return (
    <div className="flex w-full flex-wrap items-end gap-6">
      <div className="flex items-end gap-4 text-foreground">
        {[
          ["48", "text-5xl"],
          ["32", "text-[2rem]"],
          ["20", "text-xl"],
          ["14", "text-sm"],
        ].map(([size, cls]) => (
          <span key={size} className="flex flex-col items-center gap-2">
            <span className={cn(cls, "font-semibold leading-none tracking-tight")}>Aa</span>
            <span className="font-mono text-[10px] text-muted-foreground">{size}</span>
          </span>
        ))}
      </div>
      <div className="flex items-end gap-2">
        {[
          ["bg-foreground", "ink"],
          ["bg-muted-foreground", "mist"],
          ["bg-accent", "teal"],
          ["bg-coral", "coral"],
        ].map(([bg, name]) => (
          <span key={name} className="flex flex-col items-center gap-2">
            <span className={cn(bg, "h-8 w-8 rounded-lg border border-border")} />
            <span className="font-mono text-[10px] text-muted-foreground">{name}</span>
          </span>
        ))}
      </div>
      <span className="h-8 rounded-full bg-[image:var(--brand-gradient)] px-4 text-xs font-medium leading-8 text-white">
        Gradient
      </span>
    </div>
  )
}

function CodeSpecimen() {
  return (
    <pre className={cn(specimenBox, "w-full max-w-xs overflow-x-auto px-3 py-2.5 font-mono text-[11px] leading-relaxed text-muted-foreground")}>
      <span className="text-accent-ink">export function</span> <span className="text-foreground">Card</span>() {"{"}
      {"\n"}  <span className="text-accent-ink">return</span> <span className="text-foreground">&lt;article</span>
      {"\n"}    <span className="text-accent-ink">className</span>=&quot;card&quot;
      {"\n"}  <span className="text-foreground">/&gt;</span>
      {"\n"}{"}"}
    </pre>
  )
}

function InnovationSpecimen() {
  const stack = ["Next.js 16", "React 19", "Convex", "Tailwind v4", "AI agents"]
  return (
    <div className="flex flex-wrap gap-1.5">
      {stack.map((t, i) => (
        <span
          key={t}
          className="inline-flex h-6 items-center gap-1.5 rounded-full bg-muted px-2.5 font-mono text-[10px] text-muted-foreground"
        >
          {i === stack.length - 1 && (
            <span className="h-1.5 w-1.5 rounded-full bg-accent motion-safe:animate-pulse" />
          )}
          {t}
        </span>
      ))}
    </div>
  )
}

type Signal = { title: string; description: string; specimen: React.ReactNode }

const signals: Signal[] = [
  {
    title: "Problem Solver",
    description: "Turning complex challenges into elegant solutions",
    specimen: <SolverSpecimen />,
  },
  {
    title: "Design Enthusiast",
    description: "Creating beautiful and intuitive user experiences",
    specimen: <DesignSpecimen />,
  },
  {
    title: "Code Artist",
    description: "Crafting clean, maintainable, and efficient code",
    specimen: <CodeSpecimen />,
  },
  {
    title: "Innovation Driver",
    description: "Always exploring new technologies and approaches",
    specimen: <InnovationSpecimen />,
  },
]

interface SignalsSectionProps {
  onContactClick?: () => void
}

export function SignalsSection({ onContactClick }: SignalsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    if (!sectionRef.current || !cursorRef.current) return

    const section = sectionRef.current
    const cursor = cursorRef.current

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      gsap.to(cursor, {
        x: x,
        y: y,
        duration: 0.5,
        ease: "power3.out",
      })
    }

    const handleMouseEnter = () => setIsHovering(true)
    const handleMouseLeave = () => setIsHovering(false)

    section.addEventListener("mousemove", handleMouseMove)
    section.addEventListener("mouseenter", handleMouseEnter)
    section.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      section.removeEventListener("mousemove", handleMouseMove)
      section.removeEventListener("mouseenter", handleMouseEnter)
      section.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  useEffect(() => {
    if (!sectionRef.current || !headerRef.current || !gridRef.current) return

    const ctx = gsap.context(() => {
      // Header slide in from left
      gsap.fromTo(
        headerRef.current,
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      )

      const cards = gridRef.current?.querySelectorAll("article")
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <section id="signals" ref={sectionRef} className="relative py-32 px-6 md:px-12">
        <div className="w-full max-w-7xl mx-auto relative">
          <div
            ref={cursorRef}
            className={cn(
              "pointer-events-none absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 z-50",
              "w-12 h-12 rounded-full border-2 border-accent bg-accent",
              "transition-opacity duration-300",
              isHovering ? "opacity-100" : "opacity-0",
            )}
          />

          {/* Section header */}
          <div ref={headerRef} className="mb-16">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">01 / Overview</span>
          <h2 className="mt-4 font-display text-5xl md:text-7xl tracking-tight">
            Crafting digital experiences with passion and precision
          </h2>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Problem Solver - Top Left */}
          <SignalCard signal={signals[0]} />

          {/* Design Enthusiast - Top Right (spans 2 columns on lg) */}
          <SignalCard signal={signals[1]} className="lg:col-span-2" />

          {/* Connect Card - Center (spans 2 columns on md, 1 on lg, tall) */}
          <ConnectCard className="md:col-span-2 lg:col-span-1 lg:row-span-2" onClick={onContactClick} />

          {/* Code Artist - Bottom Left */}
          <SignalCard signal={signals[2]} />

          {/* Innovation Driver - Bottom Right */}
          <SignalCard signal={signals[3]} />
        </div>
        </div>
      </section>

    </>
  )
}

function SignalCard({ signal, className }: { signal: Signal; className?: string }) {
  return (
    <article
      className={cn(
        "group relative flex flex-col justify-between gap-8",
        "bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-[var(--shadow-card)]",
        "transition-[border-color,translate] duration-300 ease-(--ease-out)",
        "hover:border-accent/50 hover:-translate-y-1",
        className,
      )}
    >
      {/* Specimen thumbnail */}
      <div className="flex min-h-28 items-end" aria-hidden="true">
        {signal.specimen}
      </div>

      <div>
        <h3 className="font-display text-3xl md:text-4xl tracking-tight mb-2 group-hover:text-accent-ink transition-colors duration-300">
          {signal.title}
        </h3>
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{signal.description}</p>
      </div>

      {/* Decorative corner accent */}
      <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-accent/40 group-hover:bg-accent transition-colors duration-300" />
    </article>
  )
}

function ConnectCard({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <article
      className={cn(
        "group relative overflow-hidden",
        "bg-gradient-to-br from-accent/10 via-accent/5 to-transparent",
        "border border-accent/30 rounded-2xl p-8 md:p-12 lg:p-8",
        "flex flex-col items-center justify-center text-center",
        "transition-all duration-500 ease-out",
        "hover:border-accent hover:shadow-2xl hover:shadow-accent/10",
        "hover:scale-[1.02]",
        className,
      )}
    >
      {/* Its own little grid with beams, like Interflect's showcase panels */}
      <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
      <GridBeams rows={[[3, 6.5, 0.8], [9, 7.5, 3.1]]} cols={[[4, 7, 1.9], [11, 8, 4.4]]} />

      {/* Title */}
      <h3 className="relative font-display text-5xl md:text-6xl tracking-tight mb-6">Let's Connect</h3>

      {/* Subtitle */}
      <p className="relative text-lg md:text-xl text-foreground/80 mb-8 max-w-md">Ready to bring your ideas to life?</p>

      {/* CTA Button */}
      <button
        onClick={onClick}
        className={cn(
          "group/btn relative px-6 py-4 rounded-full z-10 whitespace-nowrap",
          "bg-accent text-accent-foreground font-medium",
          "transition-all duration-300",
          "hover:shadow-lg hover:shadow-accent/50 hover:scale-105",
          "flex items-center gap-2",
        )}
      >
        <span>Get in Touch</span>
        <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-1" />
      </button>

      {/* Decorative elements */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </article>
  )
}
