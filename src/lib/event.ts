import { createClient } from '@supabase/supabase-js';

// Server-only: initialize admin client here to avoid bundling in the browser
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

export interface CreateEventInput {
  eventName: string;
  landscapePoster: string;
  portraitPoster: string;
  dateFrom?: string;
  dateTo?: string;
  date?: string;
  time: string;
  duration: string;
  ageLimit: string;
  language: string;
  category: string;
  venue: string;
  price: string;
  description: string;
  performers: string;
}

export async function createEvent(event: CreateEventInput) {
  const { data, error } = await supabaseAdmin
    .from('events')
    .insert([
      {
        event_name: event.eventName,
        landscape_poster: event.landscapePoster,
        portrait_poster: event.portraitPoster,
        date_from: event.dateFrom && event.dateFrom.trim() !== '' ? event.dateFrom : null,
        date_to: event.dateTo && event.dateTo.trim() !== '' ? event.dateTo : null,
        date: event.date && event.date.trim() !== '' ? event.date : null,
        time: event.time,
        duration: event.duration,
        age_limit: event.ageLimit,
        language: event.language,
        category: event.category,
        venue: event.venue,
        price: event.price,
        description: event.description,
        performers: event.performers,
      },
    ])
    .select()
    .single();
  if (error) throw error;
  return data;
}
