
import { CalendarEvent } from './CalendarView.types';

const sample: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Team Standup',
    description: 'Daily sync',
    startDate: new Date().toISOString(),
    endDate: new Date(new Date().getTime()+1000*60*30).toISOString(),
    color: '#3b82f6',
    category: 'Meeting'
  },
  {
    id: 'evt-2',
    title: 'Design Review',
    startDate: new Date(new Date().getTime()+1000*60*60*24).toISOString(),
    endDate: new Date(new Date().getTime()+1000*60*60*24 + 1000*60*60).toISOString(),
    color: '#10b981',
    category: 'Design'
  }
];

export default sample;
