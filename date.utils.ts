
import { startOfMonth, endOfMonth, startOfWeek, addDays, format, isSameDay } from 'date-fns';

export const getCalendarGrid = (date: Date): Date[] => {
  const firstDay = startOfMonth(date);
  const start = startOfWeek(firstDay, { weekStartsOn: 0 });
  const days: Date[] = [];
  for (let i = 0; i < 42; i++) {
    days.push(addDays(start, i));
  }
  return days;
};

export const formatDateLabel = (d: Date) => format(d, 'yyyy-MM-dd');

export { isSameDay };
