'use client';

import React from 'react';

import { FormSectionBaseProps } from '@/types/events';

type Props = FormSectionBaseProps;

export function DateTimeSection({ register, errors }: Props) {
  return (
    <>
      <div className="flex gap-2">
        <input type="date" {...register('date')} placeholder="Date (Single)" className="w-full p-2 border rounded" />
      </div>

      <input type="time" {...register('time')} placeholder="Time" className="w-full p-2 border rounded" />
      {errors.time && <p className="text-red-600 text-sm">{errors.time.message}</p>}

      <input {...register('duration')} placeholder="Duration" className="w-full p-2 border rounded" />
      {errors.duration && <p className="text-red-600 text-sm">{errors.duration.message}</p>}
    </>
  );
}


