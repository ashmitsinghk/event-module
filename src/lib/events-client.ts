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
  console.log(`🔥 getEventsByTypeClient: Making API call for eventType='${eventType}'`)
  
  const { data, error } = await supabaseClient
    .from('events')
    .select('*')
    .eq('event_type', eventType)
    .order('created_at', { ascending: false });
  
  console.log(`🔥 getEventsByTypeClient: API call completed for eventType='${eventType}', found ${data?.length || 0} events`)
  
  if (error) {
    console.error(`🚨 getEventsByTypeClient: Error fetching events by type '${eventType}':`, error);
    return [];
  }
  
  return data || [];
}

// Add type definition near the top of the file
type FeaturedEvent = {
  id: string;
  event_name: string;
  category?: string;
  event_type?: string;
  time?: string;
  date?: string;
  venue?: string;
  language?: string;
  age_limit?: string;
  portrait_poster?: string;
  landscape_poster?: string;
}

// Client-side function to fetch featured events
export async function getFeaturedEventsClient(limit: number = 3): Promise<FeaturedEvent[]> {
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

// Add database event type definition
type DatabaseEvent = {
  id: string;
  event_name: string;
  category?: string;
  event_type?: string;
  price?: string;
  portrait_poster?: string;
  landscape_poster?: string;
  slug?: string;
  date?: string | null;
  time?: string;
  duration?: string;
  language?: string;
  venue?: string;
  description?: string;
  performers?: string;
  age_limit?: string;
  created_at?: string;
}

// Helper function to validate image URLs
function validateImageUrl(url: string | null | undefined): string {
  if (!url) return '/placeholder.svg';
  
  // Check for invalid file system paths
  if (url.includes('/mnt/') || url.includes('C:\\') || url.includes('D:\\') || url.includes('file://')) {
    console.warn('Invalid image path detected in database:', url);
    return '/placeholder.svg';
  }
  
  // Check if it's a valid web URL or relative path
  if (url.startsWith('http') || url.startsWith('/') || url.startsWith('./')) {
    return url;
  }
  
  // If it doesn't look like a valid URL, use fallback
  console.warn('Suspicious image URL detected in database:', url);
  return '/placeholder.svg';
}

// Transform database event to frontend event format
export function transformEventToFrontend(dbEvent: DatabaseEvent) {
  const portraitImage = validateImageUrl(dbEvent.portrait_poster);
  const landscapeImage = validateImageUrl(dbEvent.landscape_poster);
  
  return {
    id: dbEvent.id,
    category: dbEvent.category || dbEvent.event_type || 'Event',
    name: dbEvent.event_name,
    price: dbEvent.price || 'FREE',
    img: portraitImage !== '/placeholder.svg' ? portraitImage : landscapeImage,
    href: `/events/${dbEvent.slug}`,
    slug: dbEvent.slug,
    date: dbEvent.date || undefined, // Convert null to undefined
    time: dbEvent.time,
    duration: dbEvent.duration,
    language: dbEvent.language || 'English', // Provide default value
    venue: dbEvent.venue,
    description: dbEvent.description,
    performers: dbEvent.performers,
    ageLimit: dbEvent.age_limit || 'All', // Provide default value
    eventType: dbEvent.event_type || 'events' // Provide default value
  };
}

// Example function with unknown parameter type
export function someFunction() {
  // Function implementation
}
