
export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  startDate: string; // ISO string
  endDate: string;   // ISO string
  color?: string;
  category?: string;
}

export interface CalendarViewProps {
  events?: CalendarEvent[];
  initialView?: 'month' | 'week';
  initialDate?: string;
}
