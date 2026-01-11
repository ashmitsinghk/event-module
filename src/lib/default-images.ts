/**
 * Returns a default image based on event category/type when user hasn't uploaded one
 */
export function getDefaultEventImage(
  eventType?: string,
  category?: string
): string {
  const type = (eventType || category || '').toLowerCase();

  // Map event types/categories to default images
  const defaultImages: Record<string, string> = {
    // Movies
    movie: '/defaults/movie-default.svg',
    movies: '/defaults/movie-default.svg',
    film: '/defaults/movie-default.svg',
    cinema: '/defaults/movie-default.svg',
    
    // Sports
    sport: '/defaults/sports-default.svg',
    sports: '/defaults/sports-default.svg',
    cricket: '/defaults/sports-default.svg',
    football: '/defaults/sports-default.svg',
    hockey: '/defaults/sports-default.svg',
    basketball: '/defaults/sports-default.svg',
    tennis: '/defaults/sports-default.svg',
    badminton: '/defaults/sports-default.svg',
    athletics: '/defaults/sports-default.svg',
    
    // Campus Events
    campus: '/defaults/campus-default.svg',
    'campus event': '/defaults/campus-default.svg',
    'campus_event': '/defaults/campus-default.svg',
    'campus events': '/defaults/campus-default.svg',
    university: '/defaults/campus-default.svg',
    college: '/defaults/campus-default.svg',
    
    // General Events
    event: '/defaults/event-default.svg',
    events: '/defaults/event-default.svg',
    workshop: '/defaults/event-default.svg',
    seminar: '/defaults/event-default.svg',
    conference: '/defaults/event-default.svg',
    meetup: '/defaults/event-default.svg',
    
    // Entertainment
    concert: '/defaults/event-default.svg',
    music: '/defaults/event-default.svg',
    comedy: '/defaults/event-default.svg',
    standup: '/defaults/event-default.svg',
    party: '/defaults/event-default.svg',
    festival: '/defaults/event-default.svg',
  };

  // Return category-specific default or generic placeholder
  return defaultImages[type] || '/placeholder.svg';
}

/**
 * Gets the image URL with fallback to category-specific default
 */
export function getEventImageUrl(
  imageUrl: string | null | undefined,
  eventType?: string,
  category?: string
): string {
  // Check if imageUrl is valid (not empty, not placeholder)
  if (
    imageUrl && 
    imageUrl.trim() !== '' && 
    imageUrl !== '/placeholder.svg' &&
    !imageUrl.includes('placeholder')
  ) {
    return imageUrl;
  }
  
  return getDefaultEventImage(eventType, category);
}

