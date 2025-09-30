'use client';

import React from 'react';

import { FormSectionBaseProps } from '@/types/events';

type Props = FormSectionBaseProps;

export function EventNameAndPosters({ register, errors }: Props) {
  return (
    <>
      <input {...register('eventName')} placeholder="Event Name" className="w-full p-2 border rounded" />
      {errors.eventName && <p className="text-red-600 text-sm">{errors.eventName.message}</p>}

      <input {...register('landscapePoster')} placeholder="Landscape Poster URL" className="w-full p-2 border rounded" />
      {errors.landscapePoster && <p className="text-red-600 text-sm">{errors.landscapePoster.message}</p>}

      <input {...register('portraitPoster')} placeholder="Portrait Poster URL" className="w-full p-2 border rounded" />
      {errors.portraitPoster && <p className="text-red-600 text-sm">{errors.portraitPoster.message}</p>}
    </>
  );
}


