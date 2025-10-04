'use client';

import React from 'react';

interface Option { id: string; name?: string; slug: string; code?: string }

import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { EventFormData } from '@/types/schema';

interface Props {
  register: UseFormRegister<EventFormData>;
  errors: FieldErrors<EventFormData>;
  eventTypes: Option[];
  ageRatings: Option[];
  languages: Option[];
  categories: Option[];
}

export function MasterSelects({ register, errors, eventTypes, ageRatings, languages, categories }: Props) {
  return (
    <>
      <select {...register('eventType')} className="w-full p-2 border rounded" defaultValue="">
        <option value="" disabled>Select Event Type</option>
        {eventTypes.map(t => (
          <option key={t.id} value={t.slug}>{t.name}</option>
        ))}
      </select>
      {errors.eventType && <p className="text-red-600 text-sm">{errors.eventType.message}</p>}

      <select {...register('ageLimit')} className="w-full p-2 border rounded" defaultValue="">
        <option value="" disabled>Select Age Rating</option>
        {ageRatings.map(a => (
          <option key={a.id} value={a.code}>{a.code}{a.name ? ` - ${a.name}` : ''}</option>
        ))}
      </select>
      {errors.ageLimit && <p className="text-red-600 text-sm">{errors.ageLimit.message}</p>}

      <select {...register('language')} className="w-full p-2 border rounded" defaultValue="">
        <option value="" disabled>Select Language</option>
        {languages.map(l => (
          <option key={l.id} value={l.slug}>{l.name}</option>
        ))}
      </select>
      {errors.language && <p className="text-red-600 text-sm">{errors.language.message}</p>}

      <select {...register('category')} className="w-full p-2 border rounded" defaultValue="">
        <option value="" disabled>Select Category</option>
        
        {/* Group sports categories together */}
        <optgroup label="Sports">
          {categories
            .filter(c => ['cricket', 'hockey', 'boxing', 'football', 'basketball', 'tennis', 'badminton', 'swimming', 'athletics', 'volleyball'].includes(c.slug))
            .map(c => (
              <option key={c.id} value={c.slug}>{c.name}</option>
            ))
          }
        </optgroup>
        
        {/* Other categories */}
        <optgroup label="Other Events">
          {categories
            .filter(c => !['cricket', 'hockey', 'boxing', 'football', 'basketball', 'tennis', 'badminton', 'swimming', 'athletics', 'volleyball'].includes(c.slug))
            .map(c => (
              <option key={c.id} value={c.slug}>{c.name}</option>
            ))
          }
        </optgroup>
      </select>
      {errors.category && <p className="text-red-600 text-sm">{errors.category.message}</p>}

      <select {...register('campus_slug')} className="w-full p-2 border rounded" defaultValue="">
        <option value="">Select Campus/Category Page (Optional)</option>
        <optgroup label="Educational Campuses">
          <option value="iit-delhi">IIT Delhi</option>
          <option value="delhi-university">Delhi University</option>
          <option value="dtu-delhi">DTU Delhi</option>
          <option value="maharaja-agarsen">Maharaja Agarsen College</option>
          <option value="aiims-delhi">AIIMS Delhi</option>
          <option value="nit-delhi">NIT Delhi</option>
        </optgroup>
        <optgroup label="Sports Categories">
          <option value="cricket">Cricket</option>
          <option value="hockey">Hockey</option>
          <option value="football">Football</option>
          <option value="boxing">Boxing</option>
          <option value="tennis">Tennis</option>
          <option value="kabbadi">Kabbadi</option>
        </optgroup>
        <optgroup label="Artists/Music">
          <option value="diljit-dosanjh">Diljit Dosanjh</option>
          <option value="karan-aujla">Karan Aujla</option>
          <option value="punjabi">Punjabi Music</option>
          <option value="yo-yo-prateek">Yo YO Prateek</option>
        </optgroup>
      </select>
      {errors.campus_slug && <p className="text-red-600 text-sm">{errors.campus_slug.message}</p>}
    </>
  );
}


