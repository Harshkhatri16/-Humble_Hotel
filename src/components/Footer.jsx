import { MapPin, Phone, Mail, Compass } from 'lucide-react';
import logoImg from '../assets/Logo.png';

export default function Footer() {
  return (
    <footer className="bg-background pt-24 pb-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-5">
            <span className="font-serif text-3xl font-bold text-foreground mb-6 flex items-center gap-2">
              <img src={logoImg} alt="Humble Hotel Logo" className="h-20 w-auto object-contain" />
            </span>
            <p className="text-muted-foreground font-light leading-relaxed pr-8 mb-8">
              Great to see you at Humble Retreat Habitat Hotel & Resort, where perfection meets creation. Jaipur’s new lifestyle destination on Delhi Road.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/humblehotelresort" aria-label="Facebook" className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.86 7.94 9.8v-6.93H7.9v-2.87h2.04V9.7c0-2.02 1.2-3.14 3.03-3.14.88 0 1.83.16 1.83.16v2.01h-1.03c-1.02 0-1.34.63-1.34 1.28v1.55h2.29l-.37 2.87h-1.92v6.93C18.56 20.86 22 16.84 22 12z"/></svg>
                <span className="sr-only">Facebook</span>
              </a>
              <a href="https://www.instagram.com/humblehotelresort" aria-label="Instagram" className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm8.5 2.25a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5zm-4.25 1.25a5 5 0 1 1 0 10.001 5 5 0 0 1 0-10.001zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"/></svg>
                <span className="sr-only">Instagram</span>
              </a>
            </div>
          </div>
          
          <div className="md:col-span-4">
            <h4 className="text-lg font-serif mb-8 text-foreground font-bold tracking-wider">Contact Us</h4>
            <ul className="space-y-6 text-muted-foreground font-light">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <span className="leading-relaxed">Khasra Number 124 & 124/1, Saladwas, Chandwaji, Tehsil – Amer, District – Jaipur, Rajasthan, 303104.</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+91-96360-31621</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>info@humblehotelresort.com</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="mb-6 inline-flex items-center gap-3">
            
              <span className="text-lg font-serif font-bold text-foreground">Explore</span>
            </div>
            <ul className="space-y-4 text-muted-foreground font-light">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Events & Weddings</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Meetings and Conferences</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Gallery</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm font-light">© {new Date().getFullYear()} Humble Retreat Habitat Hotels & Resort. All rights reserved.</p>
          <p className="text-muted-foreground text-sm font-light">Created by <a href="https://harshkhatri.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:text-primary underline">Harsh Khatri</a> · Parad Infotech</p>
        </div>
      </div>
    </footer>
  );
}
