"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Inter } from "next/font/google";
import { 
  Calendar, 
  Trophy, 
  Film, 
  Users, 
  ArrowRight
} from "lucide-react";
import { SignInForm } from "@/components/auth/signin-form";
import { SignUpForm } from "@/components/auth/signup-form";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openSignIn = useCallback(() => {
    setIsSignUpOpen(false);
    setIsSignInOpen(true);
  }, []);

  const openSignUp = useCallback(() => {
    setIsSignInOpen(false);
    setIsSignUpOpen(true);
  }, []);

  const closeSignIn = useCallback(() => {
    setIsSignInOpen(false);
  }, []);

  const closeSignUp = useCallback(() => {
    setIsSignUpOpen(false);
  }, []);

  return (
    <div className={`min-h-screen bg-white ${inter.className} overflow-x-hidden`}>
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-md border-b border-gray-100 py-4" : "bg-transparent py-6"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center transform -rotate-3 hover:rotate-0 transition-transform duration-300">
              <span className="text-white font-bold text-xl">r</span>
            </div>
            <span className="text-2xl font-bold tracking-tight text-zinc-900">rkade</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <Link href="/all-campus" className="text-sm font-medium text-zinc-600 hover:text-black transition-colors">Campus</Link>
            <Link href="/sports" className="text-sm font-medium text-zinc-600 hover:text-black transition-colors">Sports</Link>
            <Link href="/movie" className="text-sm font-medium text-zinc-600 hover:text-black transition-colors">Movies</Link>
            <Link href="/events" className="text-sm font-medium text-zinc-600 hover:text-black transition-colors">Events</Link>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={openSignIn}
              className="hidden sm:block text-sm font-medium text-zinc-900 hover:text-zinc-600 transition-colors"
            >
              Sign In
            </button>
            <Button 
              onClick={openSignUp}
              className="rounded-full px-6 bg-black hover:bg-zinc-800 text-white transition-all hover:scale-105"
            >
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-100 rounded-full blur-3xl opacity-30 translate-x-1/3 -translate-y-1/4"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-100 rounded-full blur-3xl opacity-30 -translate-x-1/3 translate-y-1/4"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-100 mb-8 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-sm font-medium text-zinc-600">Live events happening now</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-900 mb-8 leading-tight">
            Your Campus.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
              Your Arena.
            </span>
          </h1>
          
          <p className="max-w-2xl mx-auto text-xl text-zinc-600 mb-10 leading-relaxed">
            The ultimate platform for university events, sports tournaments, and entertainment. 
            Join teams, book tickets, and experience the hype.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/home">
              <Button className="h-14 px-8 rounded-full text-lg bg-black hover:bg-zinc-800 text-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                Explore Events
              </Button>
            </Link>
            <Link href="/events/create">
              <Button variant="outline" className="h-14 px-8 rounded-full text-lg border-2 hover:bg-zinc-50 transition-all">
                Host an Event
              </Button>
            </Link>
          </div>

          {/* Hero Visual */}
          <div className="mt-20 relative mx-auto max-w-5xl">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-zinc-200 bg-white aspect-[16/9]">
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-100 to-zinc-50 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-4 p-8 w-full h-full opacity-80">
                  <div className="space-y-4 pt-12">
                    <div className="h-40 rounded-xl bg-zinc-200 animate-pulse"></div>
                    <div className="h-32 rounded-xl bg-zinc-300 animate-pulse delay-75"></div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-32 rounded-xl bg-zinc-300 animate-pulse delay-150"></div>
                    <div className="h-48 rounded-xl bg-zinc-200 animate-pulse delay-200"></div>
                    <div className="h-24 rounded-xl bg-zinc-300 animate-pulse delay-300"></div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <div className="h-36 rounded-xl bg-zinc-200 animate-pulse delay-100"></div>
                    <div className="h-40 rounded-xl bg-zinc-300 animate-pulse delay-200"></div>
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-zinc-400 font-medium">Interactive Dashboard Preview</span>
                </div>
              </div>
            </div>
            {/* Floating Elements */}
            <div className="absolute -left-12 top-1/4 p-4 bg-white rounded-xl shadow-xl border border-zinc-100 flex items-center gap-3 animate-bounce duration-[3000ms]">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <Trophy size={20} />
              </div>
              <div>
                <p className="text-xs text-zinc-500">Tournament</p>
                <p className="text-sm font-bold">Inter-IIT Sports</p>
              </div>
            </div>
            <div className="absolute -right-8 bottom-1/3 p-4 bg-white rounded-xl shadow-xl border border-zinc-100 flex items-center gap-3 animate-bounce duration-[4000ms]">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                <Users size={20} />
              </div>
              <div>
                <p className="text-xs text-zinc-500">Team Created</p>
                <p className="text-sm font-bold">Code Warriors</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid (Bento Box Style) */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">Everything you need</h2>
            <p className="text-lg text-zinc-600">One platform, endless possibilities.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            {/* Campus Events - Large Card */}
            <div className="md:col-span-2 row-span-1 md:row-span-2 relative group overflow-hidden rounded-3xl bg-white border border-zinc-200 shadow-sm hover:shadow-md transition-all">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10"></div>
              <Image 
                src="/iit.svg" 
                alt="Campus Events" 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 p-8 z-20">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center mb-4 text-white">
                  <Calendar size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Campus Events</h3>
                <p className="text-zinc-200 mb-4 max-w-md">Discover fests, workshops, and cultural events across universities. Never miss out on the campus buzz.</p>
                <Link href="/all-campus" className="inline-flex items-center text-white font-medium hover:underline">
                  Explore Campus <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </div>

            {/* Sports - Tall Card */}
            <div className="relative group overflow-hidden rounded-3xl bg-white border border-zinc-200 shadow-sm hover:shadow-md transition-all">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10"></div>
              <Image 
                src="/football.svg" 
                alt="Sports" 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 p-8 z-20">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center mb-4 text-white">
                  <Trophy size={24} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Sports</h3>
                <p className="text-zinc-200 mb-4">Join tournaments, form teams, and compete.</p>
                <Link href="/sports" className="inline-flex items-center text-white font-medium hover:underline">
                  View Sports <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </div>

            {/* Movies - Standard Card */}
            <div className="relative group overflow-hidden rounded-3xl bg-zinc-900 border border-zinc-800 shadow-sm hover:shadow-md transition-all">
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <Film size={120} className="text-white" />
              </div>
              <div className="absolute bottom-0 left-0 p-8 z-20">
                <h3 className="text-2xl font-bold text-white mb-2">Movies</h3>
                <p className="text-zinc-400 mb-4">Catch the latest screenings and film festivals.</p>
                <Link href="/movie" className="inline-flex items-center text-white font-medium hover:underline">
                  Watch Now <ArrowRight size={16} className="ml-2" />
                </Link>
              </div>
            </div>

            {/* Teams - Standard Card */}
            <div className="relative group overflow-hidden rounded-3xl bg-blue-600 border border-blue-500 shadow-sm hover:shadow-md transition-all">
              <div className="absolute top-0 right-0 p-8 opacity-20">
                <Users size={120} className="text-white" />
              </div>
              <div className="absolute bottom-0 left-0 p-8 z-20">
                <h3 className="text-2xl font-bold text-white mb-2">Team Up</h3>
                <p className="text-blue-100 mb-4">Create teams, invite friends, and register together.</p>
                <button 
                  onClick={openSignUp}
                  className="inline-flex items-center text-white font-medium hover:underline"
                >
                  Create Team <ArrowRight size={16} className="ml-2" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white border-y border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-extrabold text-zinc-900 mb-2">50+</p>
              <p className="text-zinc-500">Universities</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-zinc-900 mb-2">10k+</p>
              <p className="text-zinc-500">Active Students</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-zinc-900 mb-2">500+</p>
              <p className="text-zinc-500">Events Hosted</p>
            </div>
            <div>
              <p className="text-4xl font-extrabold text-zinc-900 mb-2">100%</p>
              <p className="text-zinc-500">Secure Booking</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] bg-center"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to experience the hype?</h2>
          <p className="text-xl text-zinc-400 mb-10">Join thousands of students discovering the best events around them.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              onClick={openSignUp}
              className="h-14 px-8 rounded-full text-lg bg-white text-black hover:bg-zinc-200 transition-all"
            >
              Get Started for Free
            </Button>
            <Button 
              onClick={openSignIn}
              variant="outline" 
              className="h-14 px-8 rounded-full text-lg border-zinc-700 text-white hover:bg-zinc-900 hover:text-white transition-all"
            >
              Sign In
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">r</span>
              </div>
              <span className="text-xl font-bold text-zinc-900">rkade</span>
            </div>
            <div className="flex gap-8 text-sm text-zinc-500">
              <Link href="#" className="hover:text-black transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-black transition-colors">Terms</Link>
              <Link href="#" className="hover:text-black transition-colors">Contact</Link>
            </div>
            <p className="text-sm text-zinc-400">© 2025 rkade. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Auth Modals */}
      <SignInForm 
        isModal={true}
        isOpen={isSignInOpen}
        onClose={closeSignIn}
        onSwitchToSignUp={openSignUp}
      />
      <SignUpForm 
        isModal={true}
        isOpen={isSignUpOpen}
        onClose={closeSignUp}
        onSwitchToSignIn={openSignIn}
      />
    </div>
  );
}
