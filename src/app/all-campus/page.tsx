"use client"

import React from "react"
import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Inter } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })

type Event = { id: string; category: string; name: string; img: string; slug: string }

export default function AllCampusPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")

  // Redirect to sign in if not authenticated
  useEffect(() => {
    if (status === "loading") return // Still loading
    if (!session) {
      router.push("/auth/signin")
      return
    }
  }, [session, status, router])

  const events: Event[] = [
    { id: "e1", category: "New Delhi", name: "IIT-D", img: "/brand1.svg", slug: "iit-delhi" },
    { id: "e2", category: "New Delhi", name: "DU", img: "/brand2.svg", slug: "delhi-university" },
    { id: "e3", category: "New Delhi", name: "DTU", img: "/brand3.svg", slug: "dtu-delhi" },
    { id: "e4", category: "New Delhi", name: "Maharaja Agarsen", img: "/brand3.svg", slug: "maharaja-agarsen" },
    { id: "e5", category: "New Delhi", name: "AIIMS", img: "/brand1.svg", slug: "aiims-delhi" },
    { id: "e6", category: "New Delhi", name: "NIT-D", img: "/brand2.svg", slug: "nit-delhi" },
  ]

  // Handle campus card click
  const handleCampusClick = (slug: string) => {
    router.push(`/campuses/${slug}`)
  }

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

  return (
    <div className={`min-h-dvh bg-gray-50 ${inter.className}`}>
      {/* Phone-width container */}
      <div className="mx-auto w-full max-w-[420px] bg-white">
        <header className="px-4 pt-4 pb-2">
          {/* Location and Logo */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <LocationIcon />
              <div>
                <p className="text-sm font-medium text-zinc-900">{session?.user?.current_city || "City"}</p>
                <p className="text-xs text-zinc-500">{session?.user?.current_state || "State"}</p>
              </div>
            </div>
            <div className="flex items-center gap-36">
              <span className="text-lg font-bold">Logo</span>
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-zinc-300 flex items-center justify-center overflow-hidden">
                {session?.user?.image ? (
                  <img 
                    src={session.user.image} 
                    alt={session.user.name || "User profile"} 
                    className="w-full h-full object-cover"
                    crossOrigin="anonymous"
                  />
                ) : (
                  <UserIcon />
                )}
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <form role="search" className="relative mb-4">
            <input
              type="search"
              placeholder="Search campuses..."
              aria-label="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-10 pr-3 py-2 text-[15px] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-sky-200"
            />
            <svg
              aria-hidden="true"
              className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20L17 17" />
            </svg>
          </form>
        </header>

        <main className="px-4 pb-8">
          {/* All Campus Events */}
          <section aria-labelledby="all-events" className="mb-6">
            <div className="mb-3 flex items-center gap-3">
              <h2 id="all-events" className="text-base font-medium">
                All Campuses
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {events
                .filter(event => 
                  searchQuery.trim() === "" || 
                  event.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  event.category.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((event) => (
                <article
                  key={event.id}
                  onClick={() => handleCampusClick(event.slug)}
                  className="overflow-hidden rounded-xl border border-zinc-200 bg-white cursor-pointer hover:shadow-md transition-shadow duration-200"
                >
                  <div className="h-28 w-full bg-zinc-100">
                    <img
                      src={event.img || "/placeholder.svg"}
                      alt={event.name}
                      className="h-full w-full object-cover"
                      crossOrigin="anonymous"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-[11px] text-zinc-500">{event.category}</p>
                    <h3 className="mt-0.5 line-clamp-2 text-sm font-medium">{event.name}</h3>
                    <p className="mt-1 text-[10px] text-blue-600">View Campus →</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

/* Icons */
function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-zinc-600">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
    </svg>
  )
}
