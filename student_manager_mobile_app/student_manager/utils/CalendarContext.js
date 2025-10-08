import React, { createContext, useContext, useState } from 'react';

// Kreiramo context
const CalendarContext = createContext();

// Provider komponenta
export const CalendarProvider = ({ children }) => {

  const [calendarSubjects, setCalendarSubjects] = useState([]);

  const addToCalendar = (subject) => {
    setCalendarSubjects(prev => {
      if (prev.find(s => s.id === subject.id)) return prev;
      return [...prev, subject];
    });
  };

  return (
    <CalendarContext.Provider value={{ calendarSubjects, addToCalendar }}>
      {children}
    </CalendarContext.Provider>
  );
};

export const useCalendar = () => useContext(CalendarContext);
