import { supabase } from '@/lib/supabase';
import Link from 'next/link';

import { EventData } from '@/types/schema';

interface Props {
  params: Promise<{ slug: string }>;
}

async function fetchEventBySlug(slug: string): Promise<EventData | null> {
  const { data, error } = await supabase.from('events').select('*').eq('slug', slug).single();
  if (error) return null;
  return data as EventData;
}

export default async function EventDetailPage({ params }: Props) {
  const resolvedParams = await params;
  const event = await fetchEventBySlug(resolvedParams.slug);

  if (!event) {
    return (
      <div className="max-w-4xl mx-auto py-12">
        <h1 className="text-xl font-semibold">Event not found</h1>
        <p className="mt-2 text-gray-600">The event you are looking for does not exist.</p>
        <Link href="/events" className="text-blue-600 underline mt-4 inline-block">Back to events</Link>
      </div>
    );
  }

  const dateLabel = event.date || '';

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          <h1 className="text-3xl font-bold">{event.eventName}</h1>
          {dateLabel && <p className="text-gray-700">{dateLabel}{event.time ? ` • ${event.time}` : ''}</p>}
          {event.venue && <p className="text-gray-700">{event.venue}</p>}

          {event.landscapePoster ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={event.landscapePoster} alt={event.eventName} className="w-full rounded" />
          ) : null}

          {event.description && (
            <div>
              <h2 className="text-xl font-semibold mb-2">About</h2>
              <p className="text-gray-800 whitespace-pre-line">{event.description}</p>
            </div>
          )}

          {event.performers && (
            <div>
              <h2 className="text-xl font-semibold mb-2">Performers</h2>
              <p className="text-gray-800">{event.performers}</p>
            </div>
          )}
        </div>

        <aside className="md:col-span-1">
          <div className="p-4 border rounded shadow-sm space-y-3">
            {event.price && <p className="text-2xl font-bold">₹ {event.price}</p>}
            <Link href={`/events/${event.slug}/book`} className="block text-center bg-blue-600 text-white py-2 rounded">Book Tickets</Link>
            <Link href="/events" className="block text-center border border-gray-300 py-2 rounded">Back to Events</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}


