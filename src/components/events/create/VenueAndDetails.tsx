'use client';

import React, { useEffect } from 'react';

interface Props {
  register: any;
  errors: any;
  setValue: (name: 'venue', value: any, options?: any) => void;
}

export function VenueAndDetails({ register, errors, setValue }: Props) {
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
        script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '')}&libraries=places`;
        script.async = true;
        script.defer = true;
        script.onload = () => resolve();
        script.onerror = (e) => reject(e);
        document.head.appendChild(script);
      });
    }

    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string | undefined;
    if (!apiKey) return;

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
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [setValue]);

  return (
    <>
      <input id="venue-input" {...register('venue')} placeholder="Venue (search or select)" className="w-full p-2 border rounded" />
      {errors.venue && <p className="text-red-600 text-sm">{errors.venue.message}</p>}

      <input {...register('price')} placeholder="Price" className="w-full p-2 border rounded" />
      {errors.price && <p className="text-red-600 text-sm">{errors.price.message}</p>}

      <textarea {...register('description')} placeholder="Description" className="w-full p-2 border rounded" />
      {errors.description && <p className="text-red-600 text-sm">{errors.description.message}</p>}

      <input {...register('performers')} placeholder="Performer(s)" className="w-full p-2 border rounded" />
      {errors.performers && <p className="text-red-600 text-sm">{errors.performers.message}</p>}
    </>
  );
}


