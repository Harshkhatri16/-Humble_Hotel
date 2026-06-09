import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';

export default function CustomDatePicker({ value, onChange, label }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentDate, setCurrentDate] = useState(value ? new Date(value) : new Date());
  const dropdownRef = useRef(null);

  // Synchronize internal state when value changes from outside
  useEffect(() => {
    if (value) {
      setCurrentDate(new Date(value));
    }
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedDate = value ? new Date(value) : null;
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const daysOfWeek = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  // Get days in current month
  const getDaysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
  // Get start day of month (0 = Sunday, 6 = Saturday)
  const getStartDayOfMonth = (y, m) => new Date(y, m, 1).getDay();

  const daysInMonth = getDaysInMonth(year, month);
  const startDay = getStartDayOfMonth(year, month);

  // Generate date cells
  const calendarCells = [];
  // Padding cells for previous month
  for (let i = 0; i < startDay; i++) {
    calendarCells.push(null);
  }
  // Days of current month
  for (let d = 1; d <= daysInMonth; d++) {
    calendarCells.push(new Date(year, month, d));
  }

  const handlePrevMonth = (e) => {
    e.stopPropagation();
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = (e) => {
    e.stopPropagation();
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleSelectDay = (date) => {
    if (!date) return;
    onChange(date.toISOString().split('T')[0]);
    setIsOpen(false);
  };

  // Format date for display: "June 9, 2026"
  const formatDateDisplay = (dateStr) => {
    if (!dateStr) return "Select Date";
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isPastDate = (date) => {
    if (!date) return true;
    const compareDate = new Date(date);
    compareDate.setHours(0, 0, 0, 0);
    return compareDate < today;
  };

  return (
    <div ref={dropdownRef} className="relative w-full">
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between bg-transparent text-foreground text-sm font-medium focus:outline-none text-left py-1 cursor-pointer group"
      >
        <span className="group-hover:text-primary transition-colors">
          {formatDateDisplay(value)}
        </span>
        <CalendarIcon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
      </button>

      {/* Calendar Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 mt-3 z-50 w-72 bg-background/95 backdrop-blur-xl border border-border rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] p-4 select-none"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="p-1.5 hover:bg-muted rounded-full transition-colors cursor-pointer text-foreground"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <h2 className="text-xs uppercase tracking-[0.2em] font-semibold text-foreground font-serif">
                {monthNames[month]} {year}
              </h2>
              <button
                type="button"
                onClick={handleNextMonth}
                className="p-1.5 hover:bg-muted rounded-full transition-colors cursor-pointer text-foreground"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Days of week */}
            <div className="grid grid-cols-7 text-center mb-2">
              {daysOfWeek.map((day) => (
                <span key={day} className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground">
                  {day}
                </span>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1 text-center">
              {calendarCells.map((date, idx) => {
                if (!date) return <div key={`empty-${idx}`} />;
                const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();
                const isPast = isPastDate(date);

                return (
                  <button
                    key={date.toISOString()}
                    type="button"
                    disabled={isPast}
                    onClick={() => handleSelectDay(date)}
                    className={`w-8 h-8 rounded-full text-xs flex items-center justify-center transition-all font-medium cursor-pointer ${
                      isSelected
                        ? 'bg-primary text-primary-foreground font-bold shadow-md shadow-primary/30'
                        : isPast
                        ? 'text-muted-foreground/30 line-through cursor-not-allowed'
                        : 'text-foreground hover:bg-muted'
                    }`}
                  >
                    {date.getDate()}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
