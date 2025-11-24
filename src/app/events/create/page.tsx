/// <reference types="google.maps" />
'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { EventNameAndPosters } from '@/components/events/create/EventNameAndPosters';
import { DateTimeSection } from '@/components/events/create/DateTimeSection';
import { MasterSelects } from '@/components/events/create/MasterSelects';
import { VenueAndDetails } from '@/components/events/create/VenueAndDetails';
import { TeamSettings } from '@/components/events/create/TeamSettings';
import { supabase } from '@/lib/supabase';
import { type EventFormData } from '@/types/schema';

// Helper function to load Google Maps script
function loadGoogleMaps(apiKey: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window !== 'undefined' && window.google?.maps?.places) {
      resolve();
      return;
    }
    const existing = document.getElementById('google-maps-js');
    if (existing) {
      existing.addEventListener('load', () => resolve());
      existing.addEventListener('error', (e) => reject(e));
      return;
    }
    const script = document.createElement('script');
    script.id = 'google-maps-js';
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&libraries=places`;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = (e) => reject(e);
    document.head.appendChild(script);
  });
}

export default function CreateEventPage() {
  const [eventTypes, setEventTypes] = useState<Array<{ id: string; name: string; slug: string }>>([]);
  const [categories, setCategories] = useState<Array<{ id: string; name: string; slug: string }>>([]);
  const [languages, setLanguages] = useState<Array<{ id: string; name: string; slug: string }>>([]);
  const [ageRatings, setAgeRatings] = useState<Array<{ id: string; code: string; name: string; slug: string }>>([]);
  const [loadingMaster, setLoadingMaster] = useState(true);
  const [masterError, setMasterError] = useState<string | null>(null);

  const form = useForm<EventFormData>({
    mode: 'onChange',
    defaultValues: {
      isTeamEvent: false,
    }
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = form;

  useEffect(() => {
    let isCancelled = false;
    async function loadMaster() {
      setMasterError(null);
      setLoadingMaster(true);
      try {
        const [etRes, catRes, langRes, ageRes] = await Promise.all([
          supabase.from('event_types').select('id,name,slug').eq('is_active', true).order('position', { ascending: true }),
          supabase.from('categories').select('id,name,slug').eq('is_active', true).order('position', { ascending: true }),
          supabase.from('languages').select('id,name,slug').eq('is_active', true).order('position', { ascending: true }),
          supabase.from('age_ratings').select('id,code,name,slug').eq('is_active', true).order('position', { ascending: true }),
        ]);

        if (isCancelled) return;

        if (etRes.error) throw etRes.error;
        if (catRes.error) throw catRes.error;
        if (langRes.error) throw langRes.error;
        if (ageRes.error) throw ageRes.error;

        setEventTypes(etRes.data || []);
        setCategories(catRes.data || []);
        setLanguages(langRes.data || []);
        setAgeRatings(ageRes.data || []);
        
        // Debug: Log available event types
        console.log('Available event types:', etRes.data);
      } catch (error) {
        if (!isCancelled) setMasterError(
          error instanceof Error ? error.message : 'Failed to load master data'
        );
      } finally {
        if (!isCancelled) setLoadingMaster(false);
      }
    }
    loadMaster();
    return () => {
      isCancelled = true;
    };
  }, []);

  // Google Places Autocomplete for Venue
  useEffect(() => {

    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string | undefined;
    if (!apiKey) return; // silently skip if no key configured

    let autocomplete: google.maps.places.Autocomplete | null = null;
    let cancelled = false;

    loadGoogleMaps(apiKey)
      .then(() => {
        if (cancelled) return;
        
        const input = document.getElementById('venue-input') as HTMLInputElement | null;
        if (!input || !window.google?.maps?.places) return;
        
        const options: google.maps.places.AutocompleteOptions = {
          types: ['establishment', 'geocode'],
          fields: ['formatted_address', 'geometry', 'name', 'address_components']
        };

        try {
          const autocomp = new window.google.maps.places.Autocomplete(input, options);
          // Cast to the correct type
          autocomplete = autocomp as unknown as google.maps.places.Autocomplete;
          
          if (autocomplete) {
            google.maps.event.addListener(autocomplete, 'place_changed', () => {
              if (!autocomplete) return;
              const place = autocomplete.getPlace();
              const value = place.formatted_address || place.name || '';
              if (value) {
                setValue('venue', value, { shouldDirty: true, shouldValidate: true });
              }
            });
          }
        } catch (error) {
          console.error('Error initializing Google Maps Autocomplete:', error);
        }
      })
      .catch((error: Error) => {
        console.error('Error loading Google Maps:', error);
        // input remains a normal text field
      });

    return () => {
      cancelled = true;
    };
  }, [setValue]);

  const onSubmit = async (data: EventFormData) => {
    try {
      const payload = {
        ...data,
        date: data.date && data.date.trim() !== '' ? data.date : undefined,
      };
      const res = await fetch('/api/events/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await res.json();
      if (res.ok) {
        alert('Event created!');
        // Refresh the page or redirect to events list to show the new event from database
        window.location.href = '/events';
      } else {
        alert(result.message || 'Error creating event');
      }
    } catch (error: unknown) {
      console.error('Error creating event:', error);
      alert('Error creating event');
    }
  };

  return (
    <div className="max-w-xl mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6">Create New Event</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {masterError && <p className="text-red-600 text-sm">{masterError}</p>}
        {loadingMaster && <p className="text-gray-600 text-sm">Loading options…</p>}

        <EventNameAndPosters register={register} errors={errors} />

        <DateTimeSection register={register} errors={errors} />

        <MasterSelects
          register={register}
          errors={errors}
          eventTypes={eventTypes}
          ageRatings={ageRatings}
          languages={languages}
          categories={categories}
        />

        <VenueAndDetails register={register} errors={errors} setValue={setValue} />

        <TeamSettings register={register} watch={watch} setValue={setValue} errors={errors} />

        <Button type="submit" className="w-full">Create Event</Button>
      </form>
    </div>
  );
}
