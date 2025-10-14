import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Create a singleton client instance to prevent recreation
export const supabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false, // Disable session persistence to prevent re-authentication issues
  }
});

// Client-side function to fetch events
export async function getEventsClient() {
  console.log('getEventsClient: Starting fetch...')
  const { data, error } = await supabaseClient
    .from('events')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) {
    console.error('getEventsClient: Error fetching events:', error);
    return [];
  }
  
  console.log('getEventsClient: Successfully fetched', data?.length || 0, 'events')
  return data || [];
}

// Client-side function to fetch events by category
export async function getEventsByCategoryClient(category: string) {
  const { data, error } = await supabaseClient
    .from('events')
    .select('*')
    .eq('category', category)
    .order('created_at', { ascending: false });
  
  if (error) {
    console.error('Error fetching events by category:', error);
    return [];
  }
  
  return data || [];
}

// Client-side function to fetch events by event type
export async function getEventsByTypeClient(eventType: string) {
  const { data, error } = await supabaseClient
    .from('events')
    .select('*')
    .eq('event_type', eventType)
    .order('created_at', { ascending: false });
  
  if (error) {
    console.error('Error fetching events by type:', error);
    return [];
  }
  
  return data || [];
}

// Client-side function to fetch featured events
export async function getFeaturedEventsClient(limit: number = 3) {
  const { data, error } = await supabaseClient
    .from('events')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit);
  
  if (error) {
    console.error('Error fetching featured events:', error);
    return [];
  }
  
  return data || [];
}

// Transform database event to frontend event format
export function transformEventToFrontend(dbEvent: any) {
  return {
    id: dbEvent.id,
    category: dbEvent.category || dbEvent.event_type || 'Event',
    name: dbEvent.event_name,
    price: dbEvent.price || 'FREE',
    img: dbEvent.portrait_poster || dbEvent.landscape_poster || '/placeholder.svg',
    href: `/events/${dbEvent.slug}`,
    slug: dbEvent.slug,
    date: dbEvent.date,
    time: dbEvent.time,
    duration: dbEvent.duration,
    language: dbEvent.language,
    venue: dbEvent.venue,
    description: dbEvent.description,
    performers: dbEvent.performers,
    ageLimit: dbEvent.age_limit,
    eventType: dbEvent.event_type
  };
}
