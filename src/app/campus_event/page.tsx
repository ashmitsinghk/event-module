"use client"

import React, { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Inter } from "next/font/google"
import EventGrid from "../../components/home/events"
import Categories from "../../components/home/categories"
import Carousel from "../../components/home/carousel"
import Navbar from "../../components/home/navbar"
import DesktopNavbar from "../../components/home/desktop-navbar"
import DesktopMainLayout from "../../components/home/desktop-main-layout"
import { useDesktop } from "../../hooks/useDesktop"
import { getEventsByTypeClient, transformEventToFrontend } from '@/lib/events-client'

const inter = Inter({ subsets: ["latin"] })

type Banner = { id: string; title: string; img: string; alt: string }
type EventCategory = { id: string; title: string; img: string }
type Event = {
  id: string;
  category: string;
  name: string;
  price: string;
  img: string;
  href?: string;
  date?: string;
  language: string;
  ageLimit: string;
  eventType: string;
}

export default function HomePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const isDesktop = useDesktop()

  const [activeFilters, setActiveFilters] = useState<string[]>([])

  // State for database events
  const [dbEvents, setDbEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(false)
  const [hasLoadedFromDb, setHasLoadedFromDb] = useState(false)
  const [desktopSearchQuery, setDesktopSearchQuery] = useState(''); // Add search state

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
    { id: "b5", title: "New arrivals", img: "/banner.svg", alt: "Fresh events banner" },
  ]

  // Redirect to sign-in if not authenticated
  useEffect(() => {
    if (status === "loading") return
    if (!session) {
      router.push("/auth/signin")
    }
  }, [session, status, router])

  // Fetch all events from database (campus, sports, movies)
  useEffect(() => {
    const fetchAllEvents = async () => {
      if (hasLoadedFromDb) return

      try {
        console.log('🔍 CAMPUS EVENT PAGE: Starting to fetch all events from database...')
        console.log('🔍 CAMPUS EVENT PAGE: isDesktop =', isDesktop)
        console.log('🔍 CAMPUS EVENT PAGE: User Agent =', navigator.userAgent)
        console.log('🔍 CAMPUS EVENT PAGE: Timestamp =', new Date().toISOString())
        setLoading(true)

        // Fetch all event types with detailed logging
        console.log('🔍 CAMPUS EVENT PAGE: Making Promise.all call for campus, sports, movie events...')
        const startTime = Date.now()

        const [campusEvents, sportsEvents, movieEvents] = await Promise.all([
          getEventsByTypeClient('campus_event').catch(err => { console.error('🚨 CAMPUS EVENT PAGE: Error fetching campus events:', err); return [] }),
          getEventsByTypeClient('sports').catch(err => { console.error('🚨 CAMPUS EVENT PAGE: Error fetching sports events:', err); return [] }),
          getEventsByTypeClient('movie').catch(err => { console.error('🚨 CAMPUS EVENT PAGE: Error fetching movie events:', err); return [] })
        ])

        const endTime = Date.now()
        console.log(`🔍 CAMPUS EVENT PAGE: Promise.all completed in ${endTime - startTime}ms`)
        console.log(`🔍 CAMPUS EVENT PAGE: Fetched events - Campus: ${campusEvents.length}, Sports: ${sportsEvents.length}, Movies: ${movieEvents.length}`)

        // Combine all events
        const allEvents = [...campusEvents, ...sportsEvents, ...movieEvents]
        console.log('🔍 CAMPUS EVENT PAGE: Total events combined:', allEvents.length)

        if (allEvents.length > 0) {
          const transformedEvents = allEvents.map(transformEventToFrontend)
          console.log('🔍 CAMPUS EVENT PAGE: Transformed events:', transformedEvents.length)
          setDbEvents(transformedEvents)
        } else {
          console.log('🔍 CAMPUS EVENT PAGE: No events found in database, will use fallback events')
        }
        setHasLoadedFromDb(true)
      } catch (error) {
        console.error('🚨 CAMPUS EVENT PAGE: Error fetching events from database:', error)
      } finally {
        setLoading(false)
      }
    }

    if (session) {
      fetchAllEvents()
    }
  }, [session, hasLoadedFromDb, isDesktop])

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
    { id: "c1", title: "IIT-D", img: "/Indian_Institute_of_Technology_Delhi_Logo.svg" },
    { id: "c2", title: "DU", img: "/Delhi_University.svg" },
    { id: "c3", title: "CU", img: "/Chandigarh_University_Seal.png" },
    { id: "c4", title: "DTU", img: "/DTU,_Delhi_official_logo.png" },
  ]

  const fallbackEvents: Event[] = [
    { id: "e1", category: "Campus", name: "Campus Event", price: "₹1099", img: "/brand1.svg", language: "English", ageLimit: "All", eventType: "campus" },
    { id: "e2", category: "Events", name: "General Event", price: "₹999", img: "/brand2.svg", language: "English", ageLimit: "All", eventType: "campus" },
    { id: "e3", category: "Movies", name: "Movie Screening", price: "₹299", img: "/brand3.svg", language: "Hindi", ageLimit: "13+", eventType: "movie" },
    { id: "e4", category: "Sports", name: "Sports Tournament", price: "₹199", img: "/brand3.svg", language: "English", ageLimit: "All", eventType: "sports" },
  ]

  // Debug: Force showing database events status
  console.log('🔍 CAMPUS EVENT PAGE: Events decision - dbEvents length:', dbEvents.length, 'hasLoadedFromDb:', hasLoadedFromDb, 'loading:', loading)

  const events: Event[] = dbEvents.length > 0 ? dbEvents : fallbackEvents

  // Debug: Show which events we're actually using
  console.log('🔍 CAMPUS EVENT PAGE: Final events to display:', events.length, 'Type:', dbEvents.length > 0 ? 'Database Events' : 'Fallback Events')

  if (isDesktop) {
    const eventsWithHref = events.map(event => ({
      ...event,
      href: `/events/${event.id}`
    }))
    console.log('🔍 CAMPUS EVENT PAGE: Desktop events:', events);

    return (
      <div className={`min-h-screen bg-gray-50 ${inter.className}`}>
        <DesktopNavbar logoText="rkade" onSearch={setDesktopSearchQuery} />
        <DesktopMainLayout events={eventsWithHref} searchQuery={desktopSearchQuery} />
      </div>
    )
  }

  return (
    <div className={`min-h-dvh bg-gray-50 ${inter.className}`}>
      <div className="mx-auto w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-6xl bg-white">
        <Navbar />

        <main className="px-4 sm:px-6 md:px-8 pb-[96px] md:pb-24 pt-0 md:pt-36">
          {/* Debug Information */}
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm">
            <p><strong>Debug Info:</strong></p>
            <p>Database Events: {dbEvents.length}</p>
            <p>Has Loaded: {hasLoadedFromDb.toString()}</p>
            <p>Loading: {loading.toString()}</p>
            <p>Using: {dbEvents.length > 0 ? 'Database Events' : 'Fallback Events'}</p>
            <p>Session: {session ? 'Authenticated' : 'Not authenticated'}</p>
          </div>

          {/* ✅ Carousel with events from database */}
          <Carousel events={dbEvents} banners={banners} />
          {/* Categories */}
          <Categories
            categories={eventCategories.map((c) => ({
              id: c.id,
              title: c.title,
              img: c.img,
              href: `/all-campus/`,
            }))}
            title="Campuses"
            categoryType="campus_event"
          />

          {/* Filter Buttons */}
          <div className="flex flex-row gap-3 md:gap-4 justify-center mb-6 md:mb-8">
            {["category", "date", "price", "language"].map((filter) => (
              <button
                key={filter}
                onClick={() => toggleFilter(filter)}
                className={`px-3 md:px-4 py-1 md:py-2 text-sm md:text-base font-bold rounded-full transition ${activeFilters.includes(filter)
                  ? "bg-gray-800 text-gray-200"
                  : "text-black bg-white border border-gray-200 hover:bg-gray-100 hover:text-gray-800"
                  }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>

          {/* Events */}
          {loading ? (
            <div className="mb-6 md:mb-8">
              <h2 className="mb-4 text-lg font-semibold text-zinc-900 md:text-xl">All Events</h2>
              <div className="flex justify-center items-center py-8">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-sky-600"></div>
                <span className="ml-2 text-sm text-zinc-600">Loading events...</span>
              </div>
            </div>
          ) : (
            <EventGrid
              events={events.map((e) => ({ ...e, href: `/events/${e.id}` }))}
              title="All Events"
              seeAllHref="/all-campus"
              gridClass="grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6"
            />
          )}
        </main>
      </div>
    </div>
  )
}
