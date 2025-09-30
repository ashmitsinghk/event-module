export interface Event {
  id: string;
  event_name: string;
  slug: string;
  landscape_poster: string;
  portrait_poster: string;
  date: string | null;
  time: string;
  duration: string;
  age_limit: string;
  event_type: string;
  language: string;
  category: string;
  venue: string;
  price: string;
  description: string;
  performers: string;
  creator_email: string;
  created_at: string;
}

export interface Booking {
  id: string;
  user_email: string;
  event_id: string;
  created_at: string;
  event: Event;
}