"use client";

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { EventNameAndPosters } from '@/components/events/create/EventNameAndPosters';
import { DateTimeSection } from '@/components/events/create/DateTimeSection';
import { MasterSelects } from '@/components/events/create/MasterSelects';
import { VenueAndDetails } from '@/components/events/create/VenueAndDetails';
import { supabase } from '@/lib/supabase';

const eventSchema = z.object({
  eventName: z.string().min(1, 'Event name is required'),
  landscapePoster: z.string().url('Landscape poster URL is required'),
  portraitPoster: z.string().url('Portrait poster URL is required'),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  date: z.string().optional(),
  time: z.string().min(1, 'Time is required'),
  duration: z.string().min(1, 'Duration is required'),
  eventType: z.string().min(1, 'Event type is required'),
  ageLimit: z.string().min(1, 'Age rating is required'),
  language: z.string().min(1, 'Language is required'),
  category: z.string().min(1, 'Category is required'),
  venue: z.string().min(1, 'Venue is required'),
  price: z.string().min(1, 'Price is required'),
  description: z.string().min(1, 'Description is required'),
  performers: z.string().min(1, 'Performer(s) is required'),
});

type EventFormData = z.infer<typeof eventSchema>;

export default function CreateEventPage() {
  const [eventTypes, setEventTypes] = useState<Array<{ id: string; name: string; slug: string }>>([]);
  const [categories, setCategories] = useState<Array<{ id: string; name: string; slug: string }>>([]);
  const [languages, setLanguages] = useState<Array<{ id: string; name: string; slug: string }>>([]);
  const [ageRatings, setAgeRatings] = useState<Array<{ id: string; code: string; name: string; slug: string }>>([]);
  const [loadingMaster, setLoadingMaster] = useState(true);
  const [masterError, setMasterError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<EventFormData>({
    resolver: zodResolver(eventSchema),
  });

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
      } catch (e: any) {
        if (!isCancelled) setMasterError(e?.message || 'Failed to load master data');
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
    function loadGoogleMaps(apiKey: string): Promise<void> {
      return new Promise((resolve, reject) => {
        if (typeof window !== 'undefined' && (window as any).google?.maps?.places) {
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

    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string | undefined;
    if (!apiKey) return; // silently skip if no key configured

    let autocomplete: any;
    let cancelled = false;
    loadGoogleMaps(apiKey)
      .then(() => {
        if (cancelled) return;
        const input = document.getElementById('venue-input') as HTMLInputElement | null;
        if (!input || !(window as any).google?.maps?.places) return;
        const google = (window as any).google;
        autocomplete = new google.maps.places.Autocomplete(input, {
          types: ['establishment', 'geocode'],
          fields: ['formatted_address', 'geometry', 'name', 'address_components'],
        });
        autocomplete.addListener('place_changed', () => {
          const place = autocomplete.getPlace();
          const value = place?.formatted_address || place?.name || '';
          if (value) setValue('venue', value, { shouldDirty: true, shouldValidate: true });
        });
      })
      .catch(() => {
        // ignore load errors; input remains a normal text field
      });

    return () => {
      cancelled = true;
    };
  }, [setValue]);

  const onSubmit = async (data: EventFormData) => {
    try {
      const payload = {
        ...data,
        dateFrom: data.dateFrom && data.dateFrom.trim() !== '' ? data.dateFrom : undefined,
        dateTo: data.dateTo && data.dateTo.trim() !== '' ? data.dateTo : undefined,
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
      } else {
        alert(result.message || 'Error creating event');
      }
    } catch (err) {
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

        <Button type="submit" className="w-full">Create Event</Button>
      </form>
    </div>
  );
}
