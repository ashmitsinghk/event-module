'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import Image from 'next/image';

import { signInSchema, type SignInFormData } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Background slideshow state
  const backgrounds = ['/cu.jpg', '/banner.svg', '/brand1.svg'];
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % backgrounds.length);
    }, 5000);
    return () => clearInterval(id);
  }, [backgrounds.length]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = async (data: SignInFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await signIn('credentials', {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      if (result?.error) {
        setError('Invalid email or password');
      } else {
        router.push('/home');
      }
    } catch (error) {
      console.error('Sign in error:', error);
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    signIn('google', { callbackUrl: '/home' });
  };

  return (
    // background container (fixed) + content (relative)
    <div className="relative w-full">
      {/* Fullscreen background images (stacked with fade) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {backgrounds.map((src, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{ opacity: i === active ? 1 : 0 }}
            aria-hidden
          >
            <Image src={src} alt={`bg-${i}`} fill sizes="100vw" className="object-cover w-full h-full" priority={i === 0} />
          </div>
        ))}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Form card sits above backgrounds */}
      <div className="relative z-10 flex justify-center">
        {/* Changed: gradient background + subtle border for the Card */}
        <Card className="w-full max-w-md bg-gradient-to-b from-white via-gray-100 to-slate-900 border border-gray-200">
          <CardHeader className="text-center">
            {/* Keep title readable on lighter top of gradient */}
            <CardTitle className="text-gray-900">Welcome Back</CardTitle>
            {/* Description sits slightly muted for contrast on darker area */}
            <CardDescription className="text-gray-300">Sign in to your account to continue</CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  {/* Changed: make inputs opaque white for legibility on gradient */}
                  <Input id="email" type="email" placeholder="Enter your email" className="pl-10 bg-white/90 text-black" {...register('email')} />
                </div>
                {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  {/* Changed: password input same readable styling */}
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    className="pl-10 pr-10 bg-white/90 text-black"
                    {...register('password')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 h-4 w-4 text-gray-400 hover:text-gray-600"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </button>
                </div>
                {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
              </div>

              {error && <p className="text-sm text-red-600 text-center">{error}</p>}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              {/* Changed: make divider caption low-contrast for gradient */}
              <div className="relative flex justify-center text-sm">
                <span className="bg-transparent px-2 text-gray-200">Or continue with</span>
              </div>
            </div>

            <Button type="button" variant="outline" className="w-full" onClick={handleGoogleSignIn}>
              {/* ...existing SVG and text... */}
              Continue with Google
            </Button>
          </CardContent>

          {/* Changed: footer text color to work on darker lower gradient */}
          <CardFooter className="justify-center">
            <p className="text-sm text-gray-200">
              Don&apos;t have an account?{' '}
              <Link href="/auth/signup" className="text-white/90 hover:underline">
                Sign up
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}