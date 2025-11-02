
import { useState, useCallback, useEffect } from 'react';
import { CalendarEvent } from '@/components/Calendar/CalendarView.types';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'calendar_events_v1';

export const useEventManager = (initial: CalendarEvent[] = []) => {
  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as CalendarEvent[];
    } catch (e) {}
    return initial;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    } catch (e) {}
  }, [events]);

  const addEvent = useCallback((e: Omit<CalendarEvent,'id'>) => {
    const newEv: CalendarEvent = { ...e, id: uuidv4() };
    setEvents(prev => [newEv, ...prev]);
    return newEv;
  }, []);

  const updateEvent = useCallback((id: string, updates: Partial<CalendarEvent>) => {
    setEvents(prev => prev.map(ev => ev.id === id ? { ...ev, ...updates } : ev));
  }, []);

  const deleteEvent = useCallback((id: string) => {
    setEvents(prev => prev.filter(ev => ev.id !== id));
  }, []);

  const setAll = useCallback((arr: CalendarEvent[]) => setEvents(arr), []);

  return { events, addEvent, updateEvent, deleteEvent, setEvents: setAll };
};
