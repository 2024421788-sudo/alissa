import { ScreenTab } from '../types';

interface FooterProps {
  setActiveTab: (tab: ScreenTab) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  const handleNavClick = (tab: ScreenTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-white border-t border-gray-100 py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Author Details */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <button 
            onClick={() => handleNavClick('home')}
            className="font-display text-sm font-bold tracking-wider text-[#022448] hover:opacity-80 transition-all uppercase"
          >
            Alissa Nabila
          </button>
          <p className="text-xs text-gray-400">
            © 2026 Alissa Nabila Binti Mat Naim. All rights reserved.
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-8">
          <a 
            href="https://linkedin.com/in/alissa-nabila" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs font-semibold text-gray-500 hover:text-[#022448] transition-all relative hover:underline decoration-[#C9A227] decoration-2 underline-offset-4"
          >
            LinkedIn
          </a>
          <button 
            onClick={() => handleNavClick('contact')}
            className="text-xs font-semibold text-gray-500 hover:text-[#022448] transition-all relative hover:underline decoration-[#C9A227] decoration-2 underline-offset-4"
          >
            Contact
          </button>
          <button 
            onClick={() => handleNavClick('resume')}
            className="text-xs font-semibold text-gray-500 hover:text-[#022448] transition-all relative hover:underline decoration-[#C9A227] decoration-2 underline-offset-4"
          >
            Privacy
          </button>
        </div>

      </div>
    </footer>
  );
}
