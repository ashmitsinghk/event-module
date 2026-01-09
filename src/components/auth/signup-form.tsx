'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';

import { signUpSchema, type SignUpFormData } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';

interface SignUpFormProps {
  isModal?: boolean;
  isOpen?: boolean;
  onClose?: () => void;
  onSwitchToSignIn?: () => void;
}

export function SignUpForm({ isModal = false, isOpen = true, onClose, onSwitchToSignIn }: SignUpFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    setValue,
    reset,
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    mode: 'onChange',
    defaultValues: {
      countryCode: '+91',
    },
  });

  useEffect(() => {
    if (isModal) {
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'unset';
        reset();
        setError(null);
        setCurrentStep(1);
      }
      return () => {
        document.body.style.overflow = 'unset';
      };
    }
  }, [isModal, isOpen, reset]);

  const onSubmit = async (data: SignUpFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const errorData = await response.json();
      if (response.ok) {
        if (isModal && onClose) onClose();
        router.push('/auth/signin?message=Registration successful');
      } else if (errorData.message && errorData.message.toLowerCase().includes('already exists')) {
        setError('A user with this email already exists. Please sign in or use a different email.');
      } else {
        setError(errorData.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Sign up error:', error);
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const nextStep = async () => {
    if (currentStep === 1) {
      const email = (document.getElementById('signup-email') as HTMLInputElement)?.value;
      const password = (document.getElementById('signup-password') as HTMLInputElement)?.value;
      const confirmPassword = (document.getElementById('signup-confirmPassword') as HTMLInputElement)?.value;
      
      // Check if fields have values
      if (!email) {
        setError('Please enter your email');
        return;
      }
      if (!password) {
        setError('Please enter a password');
        return;
      }
      if (!confirmPassword) {
        setError('Please confirm your password');
        return;
      }
      
      // Validate field formats
      const isValid = await trigger(['email', 'password', 'confirmPassword'] as (keyof SignUpFormData)[]);
      if (!isValid) return;
      
      if (password !== confirmPassword) {
        setError("Passwords don't match");
        return;
      }
      
      try {
        const res = await fetch(`/api/auth/check-email?email=${encodeURIComponent(email)}`);
        const result = await res.json();
        if (result.exists) {
          setError('A user with this email already exists. Please sign in or use a different email.');
          return;
        }
      } catch (error: unknown) {
        console.error('Error verifying email:', error);
        setError('Could not verify email. Please try again.');
        return;
      }
      setError(null);
      setCurrentStep(2);
    }
  };

  const prevStep = () => {
    setCurrentStep(1);
    setError(null);
  };

  const handleUseMyLocation = async () => {
    if (!('geolocation' in navigator)) {
      setLocationError('Geolocation is not supported by your browser');
      return;
    }
    setLocationError(null);
    setIsLocating(true);
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: false,
          timeout: 10000,
          maximumAge: 300000,
        });
      });

      const { latitude, longitude } = position.coords;
      const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}&localityLanguage=en`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error('Failed to reverse geocode');
      }
      const data = await res.json();
      const detectedCountry: string = data.countryName || '';
      const detectedCity: string = data.city || data.locality || data.principalSubdivision || '';

      if (detectedCountry) setValue('country', detectedCountry, { shouldValidate: true, shouldDirty: true });
      if (detectedCity) setValue('currentCity', detectedCity, { shouldValidate: true, shouldDirty: true });

      if (!detectedCountry && !detectedCity) {
        setLocationError('Could not determine city or country from your location');
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unable to access your location';
      setLocationError(message);
    } finally {
      setIsLocating(false);
    }
  };

  const handleGoogleSignUp = () => {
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
        <h1 className="text-[26px] font-semibold text-white mb-2">
          {currentStep === 1 ? 'Create an account' : 'Complete your profile'}
        </h1>
        <p className="text-[#8a8a8a] text-[15px]">
          {currentStep === 1 ? 'Please sign in or sign up below.' : 'Just a few more details.'}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
          {currentStep === 1 && (
          <>
            {/* Email field */}
            <div className="mb-4">
              <Label htmlFor="signup-email" className="text-[15px] font-medium text-white mb-2 block">
                  Email
                </Label>
              <Input
                id="signup-email"
                type="email"
                placeholder="you@email.com"
                className="h-12 bg-[#2d2d2d] border-0 text-white placeholder:text-[#6a6a6a] rounded-xl focus:ring-2 focus:ring-[#4a4a4a] transition-all text-[15px]"
                {...register('email')}
              />
              </div>

            {/* Password field */}
            <div className="mb-4">
              <Label htmlFor="signup-password" className="text-[15px] font-medium text-white mb-2 block">
                  Password
                </Label>
                <div className="relative">
                  <Input
                  id="signup-password"
                    type={showPassword ? 'text' : 'password'}
                  placeholder="Create a password"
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

            {/* Confirm Password field */}
            <div className="mb-4">
              <Label htmlFor="signup-confirmPassword" className="text-[15px] font-medium text-white mb-2 block">
                  Confirm Password
                </Label>
                <div className="relative">
                  <Input
                  id="signup-confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Re-enter your password"
                  className="h-12 bg-[#2d2d2d] border-0 text-white placeholder:text-[#6a6a6a] rounded-xl focus:ring-2 focus:ring-[#4a4a4a] transition-all pr-11 text-[15px]"
                  {...register('confirmPassword')}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#6a6a6a] hover:text-[#999] transition-colors"
                >
                  {showConfirmPassword ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {(error || errors.email || errors.password || errors.confirmPassword) && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 mb-4">
                <p className="text-sm text-red-400 text-center">
                  {error || errors.email?.message || errors.password?.message || errors.confirmPassword?.message || 'Please check your information'}
                </p>
              </div>
            )}

            {/* Continue button */}
            <Button
              type="button"
              onClick={nextStep}
              className="w-full h-12 bg-white hover:bg-[#f5f5f5] text-black font-medium rounded-xl transition-colors text-[15px] mb-4"
            >
              Continue with Email
            </Button>

            {/* Social sign up buttons */}
            <div className="space-y-3">
              <Button
                type="button"
                className="w-full h-12 bg-[#2d2d2d] hover:bg-[#3a3a3a] text-[#e0e0e0] border-0 rounded-xl transition-colors font-normal text-[15px] flex items-center justify-center gap-2"
                onClick={handleGoogleSignUp}
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Sign up with Google
              </Button>

            </div>

            {/* Sign in link for modal */}
            {isModal && (
              <p className="text-center text-[15px] text-[#8a8a8a] mt-6">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={onSwitchToSignIn}
                  className="text-white hover:text-[#ccc] transition-colors"
                >
                  Log in
                </button>
              </p>
            )}
          </>
          )}

          {currentStep === 2 && (
          <>
            {/* Name fields */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <Label htmlFor="firstName" className="text-[15px] font-medium text-white mb-2 block">
                  First name
                  </Label>
                    <Input
                      id="firstName"
                  placeholder="John"
                  className="h-12 bg-[#2d2d2d] border-0 text-white placeholder:text-[#6a6a6a] rounded-xl focus:ring-2 focus:ring-[#4a4a4a] transition-all text-[15px]"
                  {...register('firstName')}
                />
              </div>
              <div>
                <Label htmlFor="lastName" className="text-[15px] font-medium text-white mb-2 block">
                  Last name
                </Label>
                <Input
                  id="lastName"
                  placeholder="Doe"
                  className="h-12 bg-[#2d2d2d] border-0 text-white placeholder:text-[#6a6a6a] rounded-xl focus:ring-2 focus:ring-[#4a4a4a] transition-all text-[15px]"
                  {...register('lastName')}
                />
                </div>
              </div>

            {/* Phone number */}
            <div className="mb-4">
              <Label htmlFor="phone" className="text-[15px] font-medium text-white mb-2 block">
                Phone number
                </Label>
              <div className="flex gap-2">
                <div className="relative">
                    <select
                      {...register('countryCode')}
                    className="appearance-none h-12 pl-3 pr-8 bg-[#2d2d2d] border-0 text-white rounded-xl focus:ring-2 focus:ring-[#4a4a4a] transition-all text-[15px] cursor-pointer"
                      defaultValue="+91"
                    >
                      <option value="+91">🇮🇳 +91</option>
                      <option value="+1">🇺🇸 +1</option>
                      <option value="+44">🇬🇧 +44</option>
                      <option value="+86">🇨🇳 +86</option>
                      <option value="+81">🇯🇵 +81</option>
                      <option value="+82">🇰🇷 +82</option>
                    </select>
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-[#6a6a6a]">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                    <Input
                      id="phone"
                  placeholder="1234567890"
                  className="flex-1 h-12 bg-[#2d2d2d] border-0 text-white placeholder:text-[#6a6a6a] rounded-xl focus:ring-2 focus:ring-[#4a4a4a] transition-all text-[15px]"
                  {...register('phoneNumber')}
                />
              </div>
            </div>

            {/* Location */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <Label className="text-[15px] font-medium text-white">
                  Location
                  </Label>
                <button
                    type="button"
                    onClick={handleUseMyLocation}
                    disabled={isLocating}
                  className="text-[13px] text-[#8a8a8a] hover:text-white transition-colors"
                  >
                  {isLocating ? 'Detecting...' : 'Use my location'}
                </button>
                </div>
              <div className="grid grid-cols-2 gap-3">
                  <Input
                    id="country"
                  placeholder="Country"
                  className="h-12 bg-[#2d2d2d] border-0 text-white placeholder:text-[#6a6a6a] rounded-xl focus:ring-2 focus:ring-[#4a4a4a] transition-all text-[15px]"
                    {...register('country')}
                  />
                  <Input
                    id="currentCity"
                  placeholder="City"
                  className="h-12 bg-[#2d2d2d] border-0 text-white placeholder:text-[#6a6a6a] rounded-xl focus:ring-2 focus:ring-[#4a4a4a] transition-all text-[15px]"
                  {...register('currentCity')}
                />
              </div>
            </div>

            {/* Birthday and Gender */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <Label htmlFor="birthday" className="text-[15px] font-medium text-white mb-2 block">
                  Birthday <span className="text-[#6a6a6a] text-[13px]">(Optional)</span>
                  </Label>
                    <Input
                      id="birthday"
                      type="date"
                  className="h-12 bg-[#2d2d2d] border-0 text-white placeholder:text-[#6a6a6a] rounded-xl focus:ring-2 focus:ring-[#4a4a4a] transition-all [&::-webkit-calendar-picker-indicator]:invert text-[15px]"
                      {...register('birthday')}
                    />
                  </div>
              <div>
                <Label htmlFor="gender" className="text-[15px] font-medium text-white mb-2 block">
                  Gender <span className="text-[#6a6a6a] text-[13px]">(Optional)</span>
                  </Label>
                <div className="relative">
                  <Select
                    {...register('gender')}
                    className="appearance-none w-full h-12 pl-3 pr-8 bg-[#2d2d2d] border-0 text-white rounded-xl focus:ring-2 focus:ring-[#4a4a4a] transition-all cursor-pointer text-[15px]"
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer_not_to_say">Prefer not to say</option>
                  </Select>
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-[#6a6a6a]">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {(error || errors.firstName || errors.lastName || errors.phoneNumber || errors.country || errors.currentCity) && (
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 mb-4">
                <p className="text-sm text-red-400 text-center">
                  {error || 'Please complete all required fields'}
                </p>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex gap-3">
              <Button
                type="button"
                onClick={prevStep}
                className="flex-1 h-12 bg-[#2d2d2d] hover:bg-[#3a3a3a] text-[#e0e0e0] border-0 rounded-xl transition-colors font-normal text-[15px]"
              >
                Back
              </Button>
                <Button
                  type="submit"
                className="flex-1 h-12 bg-white hover:bg-[#f5f5f5] text-black font-medium rounded-xl transition-colors text-[15px]"
                  disabled={isLoading}
                >
                {isLoading ? 'Creating...' : 'Create Account'}
                </Button>
            </div>
          </>
          )}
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
        <div className="relative w-full max-w-[440px] bg-[#1a1a1a] rounded-2xl p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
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
              Start Your Event<br />Journey Today
            </h2>
            <div className="flex gap-2 justify-center">
              <div className={`h-1 rounded-full transition-all ${currentStep === 1 ? 'w-8 bg-white' : 'w-6 bg-gray-600'}`} />
              <div className={`h-1 rounded-full transition-all ${currentStep === 2 ? 'w-8 bg-white' : 'w-6 bg-gray-600'}`} />
          </div>
          </div>
          </div>
        </div>

      {/* Right Side - Form Section */}
      <div className="w-full lg:w-3/5 flex items-center justify-center p-8">
        <div className="w-full max-w-[440px] bg-[#1a1a1a] rounded-2xl p-8">
          {renderLumaForm()}
          
          {/* Sign in link for page mode - only on step 1 */}
          {currentStep === 1 && (
            <p className="text-center text-[15px] text-[#8a8a8a] mt-6">
          Already have an account?{' '}
              <Link href="/auth/signin" className="text-white hover:text-[#ccc] transition-colors">
                Log in
          </Link>
        </p>
          )}
        </div>
      </div>
    </div>
  );
}
