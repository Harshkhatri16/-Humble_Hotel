import Hero from '../components/Hero';
import BookingBar from '../components/BookingBar';
import About from '../components/About';
import Rooms from '../components/Rooms';
import Dining from '../components/Dining';
import Services from '../components/Services';

export default function Home() {
  return (
    <div className="relative">
      <Hero />
      <BookingBar />
      <About />
      <Rooms />
      <Dining />
      <Services />
    </div>
  );
}
