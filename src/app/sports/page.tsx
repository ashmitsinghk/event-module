"use client"

import React from "react"
import { useEffect, useState, useRef } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Inter } from "next/font/google"
import EventGrid from "../../components/home/events"
import Categories from "../../components/home/categories"
import BannerCarousel, { FilterButtons, useFilters } from "../../components/home/carousel"
import Navbar from "../../components/home/navbar"
import DesktopMainLayout from "../../components/home/desktop-main-layout"
import { useDesktop } from "../../hooks/useDesktop"
const inter = Inter({ subsets: ["latin"] })
import DesktopNavbar from "../../components/home/desktop-navbar"

type Banner = { id: string; title: string; img: string; alt: string }
type EventCategory = { id: string; title: string; img: string }
type Event = { id: string; category: string; name: string; price: string; img: string }

export default function HomePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const isDesktop = useDesktop()

  // Carousel state - ALL HOOKS MUST BE CALLED BEFORE ANY RETURNS
  const [index, setIndex] = useState(0)
  const sliderRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number | null>(null)
  const touchDeltaX = useRef(0)
  const { activeFilters, toggleFilter } = useFilters()

  const banners: Banner[] = [
    { id: "b1", title: "Banner title", img: "/banner.svg", alt: "Event banner" },
    { id: "b2", title: "New arrivals", img: "/banner.svg", alt: "Fresh events banner" },
    { id: "b3", title: "Banner title", img: "/banner.svg", alt: "Event banner" },
    { id: "b4", title: "New arrivals", img: "/banner.svg", alt: "Fresh events banner" },
  ]

  // Navigation functions
  

  // Redirect to sign in if not authenticated
  useEffect(() => {
    if (status === "loading") return // Still loading
    if (!session) {
      router.push("/auth/signin")
      return
    }
  }, [session, status, router])

  // Auto-advance every 5 seconds
 

  // Show loading while checking authentication
  if (status === "loading") {
    return (
      <div className={`min-h-dvh bg-white flex items-center justify-center ${inter.className}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-600 mx-auto"></div>
          <p className="mt-2 text-sm text-zinc-600">Loading...</p>
        </div>
      </div>
    )
  }

  // Don't render the page if not authenticated
  if (!session) {
    return null
  }

 

  const eventCategories: EventCategory[] = [
    { id: "c1", title: "Cricket", img: "/cricket.svg" },
    { id: "c2", title: "Football", img: "/football.svg" },
    { id: "c3", title: "Hockey", img: "/hockey.svg" },
    { id: "c4", title: "Boxing", img: "/boxing.svg" },
  ]

  const events: Event[] = [
    { id: "e1", category: "Sports", name: "Cricket Championship", price: "₹1099", img: "/cricket.svg" },
    { id: "e2", category: "Sports", name: "Football League", price: "₹899", img: "/football.svg" },
    { id: "e3", category: "Sports", name: "Hockey Tournament", price: "₹799", img: "/hockey.svg" },
    { id: "e4", category: "Sports", name: "Boxing Match", price: "₹1299", img: "/boxing.svg" },
  ]

  // If desktop, use DesktopMainLayout
  if (isDesktop) {
    
     return (
          <div className={`min-h-screen bg-gray-50 ${inter.className}`}>
            <DesktopNavbar logoText="EventApp" />
            <DesktopMainLayout events={events} />
          </div>
        )
  }

  return (
    <div className={`min-h-dvh bg-gray-50 ${inter.className}`}>
      {/* Responsive container */}
      <div className="mx-auto w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-6xl bg-white">
        <Navbar />
      

        <main className="px-4 sm:px-6 md:px-8 pb-[96px] md:pb-24">
          {/* Banner carousel (replaced by BannerCarousel component) */}
          <BannerCarousel banners={banners} />

          {/* Categories */}
          <Categories
            categories={eventCategories.map((c) => ({ id: c.id, title: c.title, img: c.img, href: c.title === 'Cricket' ? '/sports/cricket' : '#' }))}
            title="Sports"
            seeAllHref="/sports/allevents"
            gridClass="grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10"
          />
          <FilterButtons 
            filters={['Category', 'Date', 'Price', 'Language']}
            activeFilters={activeFilters}
            onToggleFilter={toggleFilter}
            className="justify-center"
          />

          {/* All Events */}
          <EventGrid
            events={events.map((e) => ({ ...e, href: `/sports/${e.id}` }))}
            title="All Sports"
            seeAllHref="/sports/allevents"
            gridClass="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
          />
        </main>
      </div>

      {/* Bottom Tab Bar */}
      
    </div>
  )
}

/* Components */






