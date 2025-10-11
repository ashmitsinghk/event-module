"use client"

import React, { useState, useEffect } from "react"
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

type Banner = {  id: string; title: string; img: string; alt: string }
type EventCategory = { id: string; title: string; img: string }
type Event = { id: string; category: string; name: string; price: string; img: string }

export default function HomePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const isDesktop = useDesktop()
  const { activeFilters, toggleFilter } = useFilters()

  const [activeFilters, setActiveFilters] = useState<string[]>([])

  // Toggle filter function
  const toggleFilter = (filter: string) => {
    setActiveFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    )
  }

  // Banners (used by your Carousel component)
  const banners: Banner[] = [
    { id: "b1", title: "Banner title", img: "/banner.svg", alt: "Event banner" },
    { id: "b2", title: "New arrivals", img: "/banner.svg", alt: "Fresh events banner" },
    { id: "b3", title: "Banner title", img: "/banner.svg", alt: "Event banner" },
    { id: "b4", title: "New arrivals", img: "/banner.svg", alt: "Fresh events banner" },
  ]

  // Redirect to sign-in if not authenticated
  useEffect(() => {
    if (status === "loading") return
    if (!session) {
      router.push("/auth/signin")
    }
  }, [session, status, router])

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

  if (!session) return null

  const eventCategories: EventCategory[] = [
    { id: "c1", title: "IIT-D", img: "/pears.svg" },
    { id: "c2", title: "DU", img: "/watermelon.svg" },
    { id: "c3", title: "GGSIU", img: "/lemon.svg" },
    { id: "c4", title: "DTU", img: "/wood.svg" },
  ]

  const events: Event[] = [
    { id: "e1", category: "Campus", name: "IIT-D Tech Fest", price: "₹599", img: "/IITD.svg" },
    { id: "e2", category: "Campus", name: "DU Cultural Night", price: "₹399", img: "/DU.svg" },
    { id: "e3", category: "Campus", name: "DTU Innovation Summit", price: "₹799", img: "/DTU.jpg" },
    { id: "e4", category: "Campus", name: "AIIMS Health Expo", price: "₹299", img: "/AIIMS.svg" },
  ]

  // If desktop, use DesktopMainLayout
  if (isDesktop) {
    return <DesktopMainLayout events={events} />
  }

  return (
    <div className={`min-h-dvh bg-gray-50 ${inter.className}`}>
      <div className="mx-auto w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-6xl bg-white">
        <Navbar />

        <main className="px-4 sm:px-6 md:px-8 pb-[96px] md:pb-24 ">
          {/* ✅ Carousel (your component handles all functionality) */}
          <Carousel banners={banners} />
          {/* Categories */}
          <Categories
            categories={eventCategories.map((c) => ({
              id: c.id,
              title: c.title,
              img: c.img,
              href: `#`,
            }))}
            title="Campuses"
          />

          {/* Filter Buttons */}
          <div className="flex flex-row gap-3 md:gap-4 justify-center mb-6 md:mb-8">
            {["category", "date", "price", "language"].map((filter) => (
              <button
                key={filter}
                onClick={() => toggleFilter(filter)}
                className={`px-3 md:px-4 py-1 md:py-2 text-sm md:text-base font-bold rounded-full transition ${
                  activeFilters.includes(filter)
                    ? "bg-gray-800 text-gray-200"
                    : "text-black bg-white border border-gray-200 hover:bg-gray-100 hover:text-gray-800"
                }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>

          {/* Events */}
          <EventGrid
            events={events.map((e) => ({ ...e, href: `/campuses/${e.id}` }))}
            title="All Campus Events"
            seeAllHref="/all-campus"
            gridClass="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
          />
        </main>
      </div>
    </div>
  )
}
