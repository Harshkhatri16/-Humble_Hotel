import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import Dropdown from './Dropdown';
import CustomDatePicker from './CustomDatePicker';

export default function BookingBar() {
  const bookingBarRef = useRef(null);

  // Set default check-in to today and check-out to tomorrow
  const getTodayString = () => new Date().toISOString().split('T')[0];
  const getTomorrowString = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const [checkIn, setCheckIn] = useState(getTodayString());
  const [checkOut, setCheckOut] = useState(getTomorrowString());
  const [guests, setGuests] = useState('2-adults');

  const guestOptions = [
    { value: '1-adult', label: '1 Adult' },
    { value: '2-adults', label: '2 Adults' },
    { value: 'family', label: 'Family' }
  ];

  // If check-in is updated to be after check-out, automatically bump check-out to check-in + 1 day
  useEffect(() => {
    if (new Date(checkIn) >= new Date(checkOut)) {
      const nextDay = new Date(checkIn);
      nextDay.setDate(nextDay.getDate() + 1);
      setCheckOut(nextDay.toISOString().split('T')[0]);
    }
  }, [checkIn, checkOut]);

  useEffect(() => {
    let hasSnapped = false;
    const handleFirstScroll = () => {
      // Trigger snap scroll on the first scroll down
      if (!hasSnapped && window.scrollY > 20) {
        hasSnapped = true;
        bookingBarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        window.removeEventListener('scroll', handleFirstScroll);
      }
    };

    window.addEventListener('scroll', handleFirstScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleFirstScroll);
  }, []);

  return (
    <div ref={bookingBarRef} className="relative z-30 w-full px-4 flex justify-center -mt-14 mb-8">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 3.2, ease: "easeOut" }}
        className="w-full max-w-5xl bg-background p-6 md:p-6 rounded-3xl md:rounded-full border border-border shadow-[0_20px_60px_rgba(0,0,0,0.15)] flex flex-col md:flex-row gap-6 md:gap-4 items-center"
      >
        {/* Check-in Custom Calendar */}
        <div className="flex-1 w-full px-4 border-b md:border-b-0 md:border-r border-border pb-4 md:pb-0">
          <label className="block text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-1">Check-in</label>
          <CustomDatePicker 
            value={checkIn} 
            onChange={setCheckIn} 
          />
        </div>

        {/* Check-out Custom Calendar */}
        <div className="flex-1 w-full px-4 border-b md:border-b-0 md:border-r border-border pb-4 md:pb-0">
          <label className="block text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-1">Check-out</label>
          <CustomDatePicker 
            value={checkOut} 
            onChange={setCheckOut} 
          />
        </div>

        {/* Guests Dropdown */}
        <div className="flex-1 w-full px-4 border-b md:border-b-0 md:border-r border-border pb-4 md:pb-0">
          <label className="block text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-1">Guests</label>
          <Dropdown 
            options={guestOptions} 
            value={guests} 
            onChange={setGuests} 
          />
        </div>

        {/* Action Button */}
        <div className="w-full md:w-auto px-2">
          <button className="w-full md:w-auto h-12 px-8 rounded-full bg-primary text-primary-foreground font-bold tracking-widest text-xs hover:bg-foreground hover:text-background transition-all shadow-lg hover:shadow-primary/50">
            CHECK AVAILABILITY
          </button>
        </div>
      </motion.div>
    </div>
  );
}
