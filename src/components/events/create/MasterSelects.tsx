'use client';

import React from 'react';

interface Option { id: string; name?: string; slug: string; code?: string }

interface Props {
  register: any;
  errors: any;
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
        {categories.map(c => (
          <option key={c.id} value={c.slug}>{c.name}</option>
        ))}
      </select>
      {errors.category && <p className="text-red-600 text-sm">{errors.category.message}</p>}
    </>
  );
}


