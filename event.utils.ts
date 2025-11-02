
import { CalendarEvent } from '@/components/Calendar/CalendarView.types';
export const eventsForDay = (events: CalendarEvent[], dateIso: string) => {
  return events.filter(ev => ev.startDate.slice(0,10) === dateIso.slice(0,10));
};
