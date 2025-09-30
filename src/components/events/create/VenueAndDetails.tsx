/// <reference types="google.maps" />
'use client';

import React, { useEffect } from 'react';
import { FormSectionProps } from '@/types/forms';
import { UseFormSetValue } from 'react-hook-form';
import { EventFormData } from '@/types/schema';

interface Props extends FormSectionProps {
  setValue: UseFormSetValue<EventFormData>;
}

export function VenueAndDetails({ register, errors, setValue }: Props) {
  useEffect(() => {
    function loadGoogleMaps(): Promise<void> {
      return new Promise((resolve, reject) => {
        if (typeof window !== 'undefined' && window.google?.maps?.places) {
          resolve();
          return;
        };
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

    if (!process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY) return;

    let autocomplete: google.maps.places.Autocomplete | null = null;
    let autocompleteListener: google.maps.MapsEventListener | null = null;
    let cancelled = false;

    loadGoogleMaps()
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
            autocompleteListener = google.maps.event.addListener(autocomplete, 'place_changed', () => {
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
      });

    return () => {
      cancelled = true;
      // Clean up event listeners
      if (autocompleteListener) {
        autocompleteListener.remove();
      }
      if (autocomplete) {
        google.maps.event.clearInstanceListeners(autocomplete);
      }
    };
  }, [setValue]);

  return (
    <>
      <input 
        id="venue-input" 
        type="text"
        {...register('venue')} 
        placeholder="Venue (search or select)" 
        className="w-full p-2 border rounded" 
      />
      {errors.venue && <p className="text-red-600 text-sm">{errors.venue.message?.toString()}</p>}

      <input 
        type="text"
        {...register('price')} 
        placeholder="Price" 
        className="w-full p-2 border rounded" 
      />
      {errors.price && <p className="text-red-600 text-sm">{errors.price.message?.toString()}</p>}

      <textarea 
        {...register('description')} 
        placeholder="Description" 
        className="w-full p-2 border rounded h-32" 
      />
      {errors.description && <p className="text-red-600 text-sm">{errors.description.message?.toString()}</p>}

      <input 
        type="text"
        {...register('performers')} 
        placeholder="Performer(s)" 
        className="w-full p-2 border rounded" 
      />
      {errors.performers && <p className="text-red-600 text-sm">{errors.performers.message?.toString()}</p>}
    </>
  );
}


