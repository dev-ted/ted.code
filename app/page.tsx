"use client"

import { useState } from "react"
import { HeroSection } from "@/components/hero-section"
import { SignalsSection } from "@/components/signals-section"
import { WorkSection } from "@/components/work-section"
import { PrinciplesSection } from "@/components/principles-section"
import { ContactSection } from "@/components/contact-section"
import { SideNav } from "@/components/side-nav"
import { Navbar } from "@/components/navbar"
import { ContactModal } from "@/components/contact-modal"
import { Footer } from "@/components/footer"
import { GridBeams } from "@/components/grid-beams"

export default function Page() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  return (
    <main className="relative min-h-screen">
      <Navbar />
      <SideNav />
      <div className="grid-bg fixed inset-0 opacity-30" aria-hidden="true" />
      <GridBeams
        className="fixed opacity-70"
        rows={[[5, 7.5, 0.6], [12, 8.5, 3.4], [21, 7, 1.8], [30, 9, 5.2]]}
        cols={[[6, 8, 2.2], [17, 7, 0.2], [29, 9, 4.1], [41, 7.5, 1.3], [55, 8.5, 3.7]]}
      />

      {/* md:pl-20 keeps content clear of the fixed side nav (w-20 on md+) */}
      <div className="relative z-10 w-full overflow-x-clip md:pl-20">
        <HeroSection onContactClick={() => setIsContactModalOpen(true)} />
        <SignalsSection onContactClick={() => setIsContactModalOpen(true)} />
        <WorkSection />
        <PrinciplesSection />
        <ContactSection onContactClick={() => setIsContactModalOpen(true)} />
      </div>

      <Footer />
      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </main>
  )
}
