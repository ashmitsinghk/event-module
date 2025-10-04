"use client"

import React from "react"
import AllCampuses, { Event } from "@/components/home/allevents"

// If you want server-side data, fetch it in the page and pass as props to AllCampuses
export default function Page() {
  const events: Event[] = [
    { id: "e1", category: "New Delhi", name: "IIT-D", img: "/brand1.svg", slug: "iit-delhi" },
    { id: "e2", category: "New Delhi", name: "DU", img: "/brand2.svg", slug: "delhi-university" },
    { id: "e3", category: "New Delhi", name: "DTU", img: "/brand3.svg", slug: "dtu-delhi" },
    { id: "e4", category: "New Delhi", name: "Maharaja Agarsen", img: "/brand3.svg", slug: "maharaja-agarsen" },
    { id: "e5", category: "New Delhi", name: "AIIMS", img: "/brand1.svg", slug: "aiims-delhi" },
    { id: "e6", category: "New Delhi", name: "NIT-D", img: "/brand2.svg", slug: "nit-delhi" },
  ]

  return <AllCampuses events={events} title="All Campuses" />
}
