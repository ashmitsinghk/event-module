'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, X } from 'lucide-react';
import Image from 'next/image';

import { signInSchema, type SignInFormData } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface SignInFormProps {
  isModal?: boolean;
  isOpen?: boolean;
  onClose?: () => void;
  onSwitchToSignUp?: () => void;
}

export function SignInForm({ isModal = false, isOpen = true, onClose, onSwitchToSignUp }: SignInFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
  });

  useEffect(() => {
    if (isModal) {
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'unset';
        reset();
        setError(null);
      }
      return () => {
        document.body.style.overflow = 'unset';
      };
    }
  }, [isModal, isOpen, reset]);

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
        if (isModal && onClose) onClose();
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

  // Render the Luma-style form content
  const renderLumaForm = () => (
    <>
      {/* Logo - Centered */}
      <div className="flex justify-center mb-8">
        <div className="w-16 h-16 rounded-full bg-[#3d3d3d] flex items-center justify-center">
          <Image src="/logo.svg" alt="Logo" width={32} height={32} className="filter brightness-0 invert" />
        </div>
      </div>

      {/* Title - Centered */}
      <div className="text-center mb-8">
        <h1 className="text-[26px] font-semibold text-white mb-2">Welcome to rkade</h1>
        <p className="text-[#8a8a8a] text-[15px]">
          Please sign in or sign up below.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Email field */}
        <div className="mb-4">
          <Label htmlFor="email" className="text-[15px] font-medium text-white mb-2 block">
            Email
          </Label>
          <Input
            id="email"
            type="email"
              placeholder="you@email.com"
              className="h-12 bg-[#2d2d2d] border-0 text-white placeholder:text-[#6a6a6a] rounded-xl focus:ring-2 focus:ring-[#4a4a4a] transition-all text-[15px]"
              {...register('email')}
            />
          </div>

          {/* Password field */}
          <div className="mb-4">
            <Label htmlFor="password" className="text-[15px] font-medium text-white mb-2 block">
              Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                className="h-12 bg-[#2d2d2d] border-0 text-white placeholder:text-[#6a6a6a] rounded-xl focus:ring-2 focus:ring-[#4a4a4a] transition-all pr-11 text-[15px]"
                {...register('password')}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#6a6a6a] hover:text-[#999] transition-colors"
              >
                {showPassword ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {(error || errors.email || errors.password) && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 mb-4">
              <p className="text-sm text-red-400 text-center">
                {error || errors.email?.message || errors.password?.message || 'Please check your credentials'}
              </p>
            </div>
          )}

        {/* Continue with Email button */}
        <Button
          type="submit"
          className="w-full h-12 bg-white hover:bg-[#f5f5f5] text-black font-medium rounded-xl transition-colors text-[15px] mb-4"
          disabled={isLoading}
        >
          {isLoading ? 'Signing in...' : 'Continue with Email'}
        </Button>

        {/* Social sign in buttons */}
        <div className="space-y-3">
          <Button
            type="button"
            className="w-full h-12 bg-[#2d2d2d] hover:bg-[#3a3a3a] text-[#e0e0e0] border-0 rounded-xl transition-colors font-normal text-[15px] flex items-center justify-center gap-2"
            onClick={handleGoogleSignIn}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Sign in with Google
          </Button>

        </div>
      </form>
    </>
  );

  // Modal mode
  if (isModal) {
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/70 backdrop-blur-lg"
          onClick={onClose}
        />

        {/* Modal Card - Exact Luma style */}
        <div className="relative w-full max-w-[440px] bg-[#1a1a1a] rounded-2xl p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
          {renderLumaForm()}
        </div>
      </div>
    );
  }

  // Page mode
  return (
    <div className="min-h-screen flex bg-[#0a0a0a]">
      {/* Left Side - Brand Section */}
      <div className="hidden lg:flex lg:w-2/5 bg-[#1a1a1a] relative overflow-hidden border-r border-gray-800">
        <div className="relative z-10 flex flex-col items-center justify-center p-12 w-full">
          <div className="text-center space-y-8">
            <div className="flex justify-center">
              <Image src="/logo.svg" alt="Logo" width={60} height={60} className="filter brightness-0 invert" />
            </div>
            <h2 className="text-4xl font-semibold leading-snug text-white">
              Where Every<br />Event Comes Alive
            </h2>
          </div>
        </div>
      </div>

      {/* Right Side - Form Section */}
      <div className="w-full lg:w-3/5 flex items-center justify-center p-8">
        <div className="w-full max-w-[440px] bg-[#1a1a1a] rounded-2xl p-8">
          {renderLumaForm()}
          
          {/* Sign up link for page mode */}
          <p className="text-center text-sm text-[#666] mt-6">
            Don&apos;t have an account?{' '}
            <Link href="/auth/signup" className="text-white hover:text-[#ccc] transition-colors">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
