'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, Mail, Lock, User, Phone, MapPin, Calendar } from 'lucide-react';
import Image from 'next/image';

import { signUpSchema, type SignUpFormData } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const router = useRouter();

  const backgrounds = ['/cu.jpg', '/banner.svg', '/brand1.svg'];
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((p) => (p + 1) % backgrounds.length), 5000);
    return () => clearInterval(id);
  }, [backgrounds.length]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    setValue,
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    mode: 'onChange',
    defaultValues: {
      countryCode: '+91',
    },
  });

  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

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
      const isValid = await trigger(['email', 'password', 'confirmPassword'] as (keyof SignUpFormData)[]);
      const email = (document.getElementById('email') as HTMLInputElement)?.value;
      const password = (document.getElementById('password') as HTMLInputElement)?.value;
      const confirmPassword = (document.getElementById('confirmPassword') as HTMLInputElement)?.value;
      if (!isValid) return;
      if (password !== confirmPassword) {
        setError("Passwords don't match");
        return;
      }
      // Check if user already exists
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
    } else {
      const isValid = await trigger(['firstName', 'lastName', 'countryCode', 'phoneNumber', 'country', 'currentCity'] as (keyof SignUpFormData)[]);
      if (isValid) {
        setCurrentStep(2);
      }
    }
  };

  const prevStep = () => {
    setCurrentStep(1);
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

  return (
    <div className="relative w-full">
      {/* Background slideshow (added) */}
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
  alt={`bg-${i}`}
  fill
  unoptimized
  className="object-cover"
/>

          </div>
        ))}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Form card (gradient + readable inputs) */}
      <div className="relative z-10 flex justify-center">
        <Card className="w-full max-w-md bg-gradient-to-b from-white via-gray-100 to-slate-900 border border-gray-200">
          <CardHeader className="text-center">
            <CardTitle className="text-gray-900">Create Account</CardTitle>
            <CardDescription className="text-gray-300">
              Step {currentStep} of 2: {currentStep === 1 ? 'Account Details' : 'Personal Information'}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {currentStep === 1 && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        className="pl-10 bg-white/90 text-black"
                        {...register('email')}
                      />
                    </div>
                    {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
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
                      >
                        {showPassword ? <EyeOff /> : <Eye />}
                      </button>
                    </div>
                    {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="Confirm your password"
                        className="pl-10 pr-10 bg-white/90 text-black"
                        {...register('confirmPassword')}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-3 h-4 w-4 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? <EyeOff /> : <Eye />}
                      </button>
                    </div>
                    {errors.confirmPassword && <p className="text-sm text-red-600">{errors.confirmPassword.message}</p>}
                  </div>

                  {/* Show password mismatch error if present */}
                  {error && <p className="text-sm text-red-600 text-center">{error}</p>}

                  <Button type="button" onClick={nextStep} className="w-full">
                    Next Step
                  </Button>
                </>
              )}

              {currentStep === 2 && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input id="firstName" placeholder="First name" className="pl-10 bg-white/90 text-black" {...register('firstName')} />
                      </div>
                      {errors.firstName && <p className="text-sm text-red-600">{errors.firstName.message}</p>}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input id="lastName" placeholder="Last name" className="pl-10 bg-white/90 text-black" {...register('lastName')} />
                      </div>
                      {errors.lastName && <p className="text-sm text-red-600">{errors.lastName.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="flex space-x-2">
                        <div className="w-32">
                          <select
                            {...register('countryCode')}
                            className="w-full p-2 border rounded bg-white"
                            defaultValue="+91"
                            style={{ fontFamily: 'Arial, sans-serif' }}
                          >
                            <option value="" disabled>Select code</option>
                            <option value="+91">IN India (+91)</option>
                            <option value="+93">AF Afghanistan (+93)</option>
                            <option value="+355">AL Albania (+355)</option>
                            <option value="+213">DZ Algeria (+213)</option>
                            <option value="+1-684">AS American Samoa (+1-684)</option>
                            <option value="+376">AD Andorra (+376)</option>
                            <option value="+244">AO Angola (+244)</option>
                            <option value="+1-264">AI Anguilla (+1-264)</option>
                            <option value="+672">AQ Antarctica (+672)</option>
                            <option value="+1-268">AG Antigua and Barbuda (+1-268)</option>
                            <option value="+54">AR Argentina (+54)</option>
                            <option value="+374">AM Armenia (+374)</option>
                            <option value="+297">AW Aruba (+297)</option>
                            <option value="+61">AU Australia (+61)</option>
                            <option value="+43">AT Austria (+43)</option>
                            <option value="+994">AZ Azerbaijan (+994)</option>
                            <option value="+1-242">BS Bahamas (+1-242)</option>
                            <option value="+973">BH Bahrain (+973)</option>
                            <option value="+880">BD Bangladesh (+880)</option>
                            <option value="+1-246">BB Barbados (+1-246)</option>
                            <option value="+375">BY Belarus (+375)</option>
                            <option value="+32">BE Belgium (+32)</option>
                            <option value="+501">BZ Belize (+501)</option>
                            <option value="+229">BJ Benin (+229)</option>
                            <option value="+1-441">BM Bermuda (+1-441)</option>
                            <option value="+975">BT Bhutan (+975)</option>
                            <option value="+591">BO Bolivia (+591)</option>
                            <option value="+387">BA Bosnia and Herzegovina (+387)</option>
                            <option value="+267">BW Botswana (+267)</option>
                            <option value="+55">BR Brazil (+55)</option>
                            <option value="+246">IO British Indian Ocean Territory (+246)</option>
                            <option value="+1-284">VG British Virgin Islands (+1-284)</option>
                            <option value="+673">BN Brunei (+673)</option>
                            <option value="+359">BG Bulgaria (+359)</option>
                            <option value="+226">BF Burkina Faso (+226)</option>
                            <option value="+257">BI Burundi (+257)</option>
                            <option value="+855">KH Cambodia (+855)</option>
                            <option value="+237">CM Cameroon (+237)</option>
                            <option value="+1">CA Canada (+1)</option>
                            <option value="+238">CV Cape Verde (+238)</option>
                            <option value="+1-345">KY Cayman Islands (+1-345)</option>
                            <option value="+236">CF Central African Republic (+236)</option>
                            <option value="+235">TD Chad (+235)</option>
                            <option value="+56">CL Chile (+56)</option>
                            <option value="+86">CN China (+86)</option>
                            <option value="+61">CX Christmas Island (+61)</option>
                            <option value="+61">CC Cocos Islands (+61)</option>
                            <option value="+57">CO Colombia (+57)</option>
                            <option value="+269">KM Comoros (+269)</option>
                            <option value="+242">CG Republic of the Congo (+242)</option>
                            <option value="+243">CD Democratic Republic of the Congo (+243)</option>
                            <option value="+682">CK Cook Islands (+682)</option>
                            <option value="+506">CR Costa Rica (+506)</option>
                            <option value="+385">HR Croatia (+385)</option>
                            <option value="+53">CU Cuba (+53)</option>
                            <option value="+599">CW Curacao (+599)</option>
                            <option value="+357">CY Cyprus (+357)</option>
                            <option value="+420">CZ Czech Republic (+420)</option>
                            <option value="+45">DK Denmark (+45)</option>
                            <option value="+253">DJ Djibouti (+253)</option>
                            <option value="+1-767">DM Dominica (+1-767)</option>
                            <option value="+1-809">DO Dominican Republic (+1-809)</option>
                            <option value="+1-829">DO Dominican Republic (+1-829)</option>
                            <option value="+1-849">DO Dominican Republic (+1-849)</option>
                            <option value="+670">TL East Timor (+670)</option>
                            <option value="+593">EC Ecuador (+593)</option>
                            <option value="+20">EG Egypt (+20)</option>
                            <option value="+503">SV El Salvador (+503)</option>
                            <option value="+240">GQ Equatorial Guinea (+240)</option>
                            <option value="+291">ER Eritrea (+291)</option>
                            <option value="+372">EE Estonia (+372)</option>
                            <option value="+251">ET Ethiopia (+251)</option>
                            <option value="+500">FK Falkland Islands (+500)</option>
                            <option value="+298">FO Faroe Islands (+298)</option>
                            <option value="+679">FJ Fiji (+679)</option>
                            <option value="+358">FI Finland (+358)</option>
                            <option value="+33">FR France (+33)</option>
                            <option value="+689">PF French Polynesia (+689)</option>
                            <option value="+241">GA Gabon (+241)</option>
                            <option value="+220">GM Gambia (+220)</option>
                            <option value="+995">GE Georgia (+995)</option>
                            <option value="+49">DE Germany (+49)</option>
                            <option value="+233">GH Ghana (+233)</option>
                            <option value="+350">GI Gibraltar (+350)</option>
                            <option value="+30">GR Greece (+30)</option>
                            <option value="+299">GL Greenland (+299)</option>
                            <option value="+1-473">GD Grenada (+1-473)</option>
                            <option value="+1-671">GU Guam (+1-671)</option>
                            <option value="+502">GT Guatemala (+502)</option>
                            <option value="+44-1481">GG Guernsey (+44-1481)</option>
                            <option value="+224">GN Guinea (+224)</option>
                            <option value="+245">GW Guinea-Bissau (+245)</option>
                            <option value="+592">GY Guyana (+592)</option>
                            <option value="+509">HT Haiti (+509)</option>
                            <option value="+504">HN Honduras (+504)</option>
                            <option value="+852">HK Hong Kong (+852)</option>
                            <option value="+36">HU Hungary (+36)</option>
                            <option value="+354">IS Iceland (+354)</option>
                            <option value="+62">ID Indonesia (+62)</option>
                            <option value="+98">IR Iran (+98)</option>
                            <option value="+964">IQ Iraq (+964)</option>
                            <option value="+353">IE Ireland (+353)</option>
                            <option value="+44-1624">IM Isle of Man (+44-1624)</option>
                            <option value="+972">IL Israel (+972)</option>
                            <option value="+39">IT Italy (+39)</option>
                            <option value="+225">CI Ivory Coast (+225)</option>
                            <option value="+1-876">JM Jamaica (+1-876)</option>
                            <option value="+81">JP Japan (+81)</option>
                            <option value="+44-1534">JE Jersey (+44-1534)</option>
                            <option value="+962">JO Jordan (+962)</option>
                            <option value="+7">KZ Kazakhstan (+7)</option>
                            <option value="+254">KE Kenya (+254)</option>
                            <option value="+686">KI Kiribati (+686)</option>
                            <option value="+383">XK Kosovo (+383)</option>
                            <option value="+965">KW Kuwait (+965)</option>
                            <option value="+996">KG Kyrgyzstan (+996)</option>
                            <option value="+856">LA Laos (+856)</option>
                            <option value="+371">LV Latvia (+371)</option>
                            <option value="+961">LB Lebanon (+961)</option>
                            <option value="+266">LS Lesotho (+266)</option>
                            <option value="+231">LR Liberia (+231)</option>
                            <option value="+218">LY Libya (+218)</option>
                            <option value="+423">LI Liechtenstein (+423)</option>
                            <option value="+370">LT Lithuania (+370)</option>
                            <option value="+352">LU Luxembourg (+352)</option>
                            <option value="+853">MO Macau (+853)</option>
                            <option value="+389">MK Macedonia (+389)</option>
                            <option value="+261">MG Madagascar (+261)</option>
                            <option value="+265">MW Malawi (+265)</option>
                            <option value="+60">MY Malaysia (+60)</option>
                            <option value="+960">MV Maldives (+960)</option>
                            <option value="+223">ML Mali (+223)</option>
                            <option value="+356">MT Malta (+356)</option>
                            <option value="+692">MH Marshall Islands (+692)</option>
                            <option value="+222">MR Mauritania (+222)</option>
                            <option value="+230">MU Mauritius (+230)</option>
                            <option value="+262">YT Mayotte (+262)</option>
                            <option value="+52">MX Mexico (+52)</option>
                            <option value="+691">FM Micronesia (+691)</option>
                            <option value="+373">MD Moldova (+373)</option>
                            <option value="+377">MC Monaco (+377)</option>
                            <option value="+976">MN Mongolia (+976)</option>
                            <option value="+382">ME Montenegro (+382)</option>
                            <option value="+1-664">MS Montserrat (+1-664)</option>
                            <option value="+212">MA Morocco (+212)</option>
                            <option value="+258">MZ Mozambique (+258)</option>
                            <option value="+264">NA Namibia (+264)</option>
                            <option value="+674">NR Nauru (+674)</option>
                            <option value="+977">NP Nepal (+977)</option>
                            <option value="+31">NL Netherlands (+31)</option>
                            <option value="+599">AN Netherlands Antilles (+599)</option>
                            <option value="+687">NC New Caledonia (+687)</option>
                            <option value="+64">NZ New Zealand (+64)</option>
                            <option value="+505">NI Nicaragua (+505)</option>
                            <option value="+227">NE Niger (+227)</option>
                            <option value="+234">NG Nigeria (+234)</option>
                            <option value="+683">NU Niue (+683)</option>
                            <option value="+1-670">MP Northern Mariana Islands (+1-670)</option>
                            <option value="+850">KP North Korea (+850)</option>
                            <option value="+47">NO Norway (+47)</option>
                            <option value="+968">OM Oman (+968)</option>
                            <option value="+92">PK Pakistan (+92)</option>
                            <option value="+680">PW Palau (+680)</option>
                            <option value="+970">PS Palestine (+970)</option>
                            <option value="+507">PA Panama (+507)</option>
                            <option value="+675">PG Papua New Guinea (+675)</option>
                            <option value="+595">PY Paraguay (+595)</option>
                            <option value="+51">PE Peru (+51)</option>
                            <option value="+63">PH Philippines (+63)</option>
                            <option value="+64">PN Pitcairn (+64)</option>
                            <option value="+48">PL Poland (+48)</option>
                            <option value="+351">PT Portugal (+351)</option>
                            <option value="+1-787">PR Puerto Rico (+1-787)</option>
                            <option value="+1-939">PR Puerto Rico (+1-939)</option>
                            <option value="+974">QA Qatar (+974)</option>
                            <option value="+262">RE Reunion (+262)</option>
                            <option value="+40">RO Romania (+40)</option>
                            <option value="+7">RU Russia (+7)</option>
                            <option value="+250">RW Rwanda (+250)</option>
                            <option value="+590">BL Saint Barthelemy (+590)</option>
                            <option value="+685">WS Samoa (+685)</option>
                            <option value="+378">SM San Marino (+378)</option>
                            <option value="+239">ST Sao Tome and Principe (+239)</option>
                            <option value="+966">SA Saudi Arabia (+966)</option>
                            <option value="+221">SN Senegal (+221)</option>
                            <option value="+381">RS Serbia (+381)</option>
                            <option value="+248">SC Seychelles (+248)</option>
                            <option value="+232">SL Sierra Leone (+232)</option>
                            <option value="+65">SG Singapore (+65)</option>
                            <option value="+1-721">SX Sint Maarten (+1-721)</option>
                            <option value="+421">SK Slovakia (+421)</option>
                            <option value="+386">SI Slovenia (+386)</option>
                            <option value="+677">SB Solomon Islands (+677)</option>
                            <option value="+252">SO Somalia (+252)</option>
                            <option value="+27">ZA South Africa (+27)</option>
                            <option value="+82">KR South Korea (+82)</option>
                            <option value="+211">SS South Sudan (+211)</option>
                            <option value="+34">ES Spain (+34)</option>
                            <option value="+94">LK Sri Lanka (+94)</option>
                            <option value="+290">SH Saint Helena (+290)</option>
                            <option value="+1-869">KN Saint Kitts and Nevis (+1-869)</option>
                            <option value="+1-758">LC Saint Lucia (+1-758)</option>
                            <option value="+590">MF Saint Martin (+590)</option>
                            <option value="+508">PM Saint Pierre and Miquelon (+508)</option>
                            <option value="+1-784">VC Saint Vincent and the Grenadines (+1-784)</option>
                            <option value="+249">SD Sudan (+249)</option>
                            <option value="+597">SR Suriname (+597)</option>
                            <option value="+47">SJ Svalbard and Jan Mayen (+47)</option>
                            <option value="+268">SZ Swaziland (+268)</option>
                            <option value="+46">SE Sweden (+46)</option>
                            <option value="+41">CH Switzerland (+41)</option>
                            <option value="+963">SY Syria (+963)</option>
                            <option value="+886">TW Taiwan (+886)</option>
                            <option value="+992">TJ Tajikistan (+992)</option>
                            <option value="+255">TZ Tanzania (+255)</option>
                            <option value="+66">TH Thailand (+66)</option>
                            <option value="+228">TG Togo (+228)</option>
                            <option value="+690">TK Tokelau (+690)</option>
                            <option value="+676">TO Tonga (+676)</option>
                            <option value="+1-868">TT Trinidad and Tobago (+1-868)</option>
                            <option value="+216">TN Tunisia (+216)</option>
                            <option value="+90">TR Turkey (+90)</option>
                            <option value="+993">TM Turkmenistan (+993)</option>
                            <option value="+1-649">TC Turks and Caicos Islands (+1-649)</option>
                            <option value="+688">TV Tuvalu (+688)</option>
                            <option value="+971">AE United Arab Emirates (+971)</option>
                            <option value="+256">UG Uganda (+256)</option>
                            <option value="+44">GB United Kingdom (+44)</option>
                            <option value="+380">UA Ukraine (+380)</option>
                            <option value="+598">UY Uruguay (+598)</option>
                            <option value="+1">US United States (+1)</option>
                            <option value="+998">UZ Uzbekistan (+998)</option>
                            <option value="+678">VU Vanuatu (+678)</option>
                            <option value="+379">VA Vatican (+379)</option>
                            <option value="+58">VE Venezuela (+58)</option>
                            <option value="+84">VN Vietnam (+84)</option>
                            <option value="+1-340">VI U.S. Virgin Islands (+1-340)</option>
                            <option value="+681">WF Wallis and Futuna (+681)</option>
                            <option value="+212">EH Western Sahara (+212)</option>
                            <option value="+967">YE Yemen (+967)</option>
                            <option value="+260">ZM Zambia (+260)</option>
                            <option value="+263">ZW Zimbabwe (+263)</option>
                          </select>
                        </div>
                        <div className="flex-1 relative">
                          <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input id="phone" placeholder="Phone number" className="pl-10 bg-white/90 text-black" {...register('phoneNumber')} />
                        </div>
                      </div>
                      {(errors.countryCode || errors.phoneNumber) && (
                        <p className="text-sm text-red-600">{errors.countryCode?.message || errors.phoneNumber?.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="country">Country</Label>
                      <Button type="button" variant="outline" size="sm" onClick={handleUseMyLocation} disabled={isLocating}>
                        {isLocating ? 'Detecting…' : 'Use my location'}
                      </Button>
                    </div>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input id="country" placeholder="Your country" className="pl-10 bg-white/90 text-black" {...register('country')} />
                    </div>
                    {errors.country && <p className="text-sm text-red-600">{errors.country.message}</p>}
                    {locationError && <p className="text-xs text-red-600">{locationError}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="currentCity">Current City</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input id="currentCity" placeholder="Your current city" className="pl-10 bg-white/90 text-black" {...register('currentCity')} />
                    </div>
                    {errors.currentCity && <p className="text-sm text-red-600">{errors.currentCity.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="birthday">Birthday (Optional)</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input id="birthday" type="date" className="pl-10 bg-white/90 text-black" {...register('birthday')} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender (Optional)</Label>
                    <Select {...register('gender')} className="bg-white/90 text-black">
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                      <option value="prefer_not_to_say">Prefer not to say</option>
                    </Select>
                  </div>

                  {error && <p className="text-sm text-red-600 text-center">{error}</p>}

                  <div className="flex space-x-2">
                    <Button type="button" onClick={prevStep} variant="outline" className="flex-1">
                      Back
                    </Button>
                    <Button type="submit" className="flex-1" disabled={isLoading}>
                      {isLoading ? 'Creating Account...' : 'Create Account'}
                    </Button>
                  </div>
                </>
              )}
            </form>
          </CardContent>

          <CardFooter className="justify-center">
            <p className="text-sm text-gray-200">
              Already have an account?{' '}
              <Link href="/auth/signin" className="text-white/90 hover:underline">
                Sign in
              </Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}