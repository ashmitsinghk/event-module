"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  // background images to iterate
  const backgrounds = [
    "/football.svg",
    "/iit.svg",
    "/DU.svg",
  ];

  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % backgrounds.length);
    }, 5000); // change every 5 seconds
    return () => clearInterval(id);
  }, [backgrounds.length]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 relative">
      {/* Fullscreen background images (stacked with fade transition) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {backgrounds.map((src, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{ opacity: i === active ? 1 : 0 }}
            aria-hidden
          >
            <Image
              src={src}
              alt={`background-${i}`}
              fill
              sizes="100vw"
              className="object-cover w-full h-full"
              priority={i === 0}
            />
          </div>
        ))}
        {/* optional overlay for better contrast */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Page content above background */}
      <div className="relative z-10 max-w-md w-full space-y-8 text-center">
        <div className=" bg-gradient-to-b from-white via-gray-100 to-slate-900 border border-gray-200 p-8 rounded-2xl shadow-xl">
          {/* logo */}
          <div className="flex items-center justify-center mb-4">
            <div className={`w-24 h-24 rounded-full bg-black flex items-center justify-center ${inter.className}`}>
              <h1 className="text-white font-extrabold text-2xl tracking-tight">
                <span className="inline-block -rotate-12 mr-1">e</span>vently
              </h1>
            </div>
          </div>

          <div className="mb-4">
            
            <p className="text-base text-gray-600">
              A fully modularized web app with authentication
            </p>
          </div>

          <div className="space-y-4 mt-6">
            <Link href="/auth/signin" className="block">
              <Button className="w-full py-3">Sign In</Button>
            </Link>

            <Link href="/auth/signup" className="block">
              <Button variant="outline" className="w-full py-3">
                Create Account
              </Button>
            </Link>
          </div>

       
        </div>

        <div className="text-center text-xs text-gray-400">
          © {new Date().getFullYear()} Evently
        </div>
      </div>
    </div>
  );
}
