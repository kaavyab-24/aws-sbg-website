// types/events.ts
// The shape of an event entry in content/event-list.ts.
// A `?` after a field name means that field is optional.

export interface DocLink {
  label: string
  url: string
}

export interface PastEvent {
  id: string
  title: string
  date: string
  location: string
  category: string
  categoryTone: string
  description: string
  attendees?: number
  highlight: string
  photos: string[]
  docLinks?: DocLink[]
  youtubeUrl?: string
}

export interface UpcomingEvent {
  id: string
  title: string
  date: string
  time: string
  location: string
  category: string
  categoryTone: string
  description: string
  spotsLeft: number
  posterUrl?: string
  rsvpUrl?: string
  instagramUrl?: string
  isHybrid?: boolean
  zoomUrl?: string
}
