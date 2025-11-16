import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
// FIX: Import `formatNewsDate` to resolve the 'Cannot find name' error.
import { formatNewsDate } from '../data/news';

interface DatePickerCalendarProps {
  availableDates: string[];
  selectedDate: string | null;
  onDateSelect: (date: string) => void;
  onClose: () => void;
  // When true, the calendar will open on the current month instead of the selected date's month
  showCurrentMonthByDefault?: boolean;
}

const DatePickerCalendar: React.FC<DatePickerCalendarProps> = ({
  availableDates,
  selectedDate,
  onDateSelect,
  onClose,
  showCurrentMonthByDefault,
}) => {
  // Show the current month by default for better usability; if a date is already selected use that.
  const getInitialDate = () => {
    if (!showCurrentMonthByDefault && selectedDate) return new Date(`${selectedDate}T12:00:00Z`);
    // default to current month so the user sees the current calendar view by default
    return new Date();
  };
  
  const [currentDate, setCurrentDate] = useState(getInitialDate());

  const availableDatesSet = useMemo(() => new Set(availableDates), [availableDates]);

  const changeMonth = (amount: number) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(newDate.getMonth() + amount);
      return newDate;
    });
  };

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthName = currentDate.toLocaleString('default', { month: 'long', timeZone: 'UTC' });
  const year = currentDate.getUTCFullYear();

  const getDaysInMonth = () => {
    const year = currentDate.getUTCFullYear();
    const month = currentDate.getUTCMonth();
    const date = new Date(Date.UTC(year, month, 1));
    const days = [];
    while (date.getUTCMonth() === month) {
      days.push(new Date(date));
      date.setUTCDate(date.getUTCDate() + 1);
    }
    return days;
  };

  const getCalendarGrid = () => {
    const daysInMonth = getDaysInMonth();
    const firstDayOfMonth = daysInMonth[0].getUTCDay();
    const grid = [];

    // Add padding for days before the start of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      grid.push(null);
    }
    
    daysInMonth.forEach(day => grid.push(day));

    return grid;
  };
  
  const calendarGrid = getCalendarGrid();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="calendar-heading"
    >
      <motion.div
        className="bg-white dark:bg-stone-800 rounded-2xl shadow-2xl p-6 w-full max-w-sm border border-stone-200 dark:border-stone-700"
        onClick={e => e.stopPropagation()} // Prevent closing modal on calendar click
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <div className="flex justify-between items-center mb-6">
          <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-700" aria-label="Previous month">
            &lt;
          </button>
          <h2 id="calendar-heading" className="text-lg font-semibold text-stone-800 dark:text-stone-200">
            {monthName} {year}
          </h2>
          <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-700" aria-label="Next month">
            &gt;
          </button>
        </div>

        <div className="grid grid-cols-7 gap-y-2 text-center text-sm text-stone-500 dark:text-stone-400 mb-4">
          {daysOfWeek.map(day => <div key={day}>{day}</div>)}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {calendarGrid.map((day, index) => {
            if (!day) return <div key={`pad-${index}`}></div>;

            const dayString = day.toISOString().split('T')[0];
            const isAvailable = availableDatesSet.has(dayString);
            const isSelected = selectedDate === dayString;

            let classes = "w-10 h-10 flex items-center justify-center rounded-full transition-colors duration-200 text-sm ";
            if (isSelected) {
              classes += "bg-stone-800 dark:bg-stone-200 text-white dark:text-stone-900 font-bold";
            } else if (isAvailable) {
              classes += "bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-200 hover:bg-[var(--accent-color)] hover:text-white dark:hover:text-stone-900 font-medium";
            } else {
              classes += "text-stone-400 dark:text-stone-500 cursor-not-allowed";
            }

            return (
              <div key={dayString} className="flex justify-center items-center">
                  <button
                    onClick={() => onDateSelect(dayString)}
                    disabled={!isAvailable}
                    className={classes}
                    aria-label={`Select date ${formatNewsDate(dayString)}`}
                  >
                    {day.getUTCDate()}
                  </button>
              </div>
            );
          })}
        </div>
         <button 
            onClick={onClose} 
            className="w-full mt-6 py-2 bg-stone-100 dark:bg-stone-700 text-stone-700 dark:text-stone-200 font-semibold rounded-lg hover:bg-stone-200 dark:hover:bg-stone-600 transition-colors duration-200"
        >
            Close
        </button>
      </motion.div>
    </div>
  );
};

export default DatePickerCalendar;