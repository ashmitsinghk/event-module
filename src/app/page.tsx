import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 text-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Event Module</h1>
          <p className="text-lg text-gray-600 mb-8">
            A fully modularized web app with authentication
          </p>
        </div>
        
        <div className="space-y-4">
          <Link href="/auth/signin" className="block">
            <Button className="w-full">
              Sign In
            </Button>
          </Link>
          
          <Link href="/auth/signup" className="block">
            <Button variant="outline" className="w-full">
              Create Account
            </Button>
          </Link>
        </div>
        
        <div className="text-sm text-gray-500">
          <p>Built with Next.js, NextAuth, and Supabase</p>
        </div>
      </div>
    </div>
  );
}
