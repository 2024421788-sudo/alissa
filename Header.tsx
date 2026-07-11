import { useState } from 'react';
import { ScreenTab } from '../types';
import { Menu, X, Home, User, GraduationCap, Award, Briefcase, FileText, Mail, Heart } from 'lucide-react';

interface HeaderProps {
  activeTab: ScreenTab;
  setActiveTab: (tab: ScreenTab) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { id: ScreenTab; label: string; icon: any }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: User },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'skills', label: 'Skills', icon: Award },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'honors', label: 'Honors', icon: Heart },
    { id: 'resume', label: 'Resume', icon: FileText },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const handleNavClick = (tab: ScreenTab) => {
    setActiveTab(tab);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Header Container */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 transition-all duration-300 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsOpen(true)}
              className="p-1 text-gray-500 hover:text-[#022448] lg:hidden focus:outline-none"
              id="mobile-menu-toggle"
              aria-label="Toggle menu"
            >
              <Menu className="w-6 h-6" />
            </button>
            <button 
              onClick={() => handleNavClick('home')}
              className="font-display text-lg font-bold tracking-tight text-[#022448] uppercase flex items-center gap-1 hover:opacity-80 transition-all"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#C9A227]"></span>
              Alissa Nabila
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 font-sans text-sm font-semibold tracking-wide transition-all ${
                    isActive 
                      ? 'text-[#022448]' 
                      : 'text-gray-500 hover:text-[#022448]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C9A227] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Hire Me CTA Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavClick('contact')}
              className="bg-[#022448] hover:bg-[#1e3a5f] text-white px-5 py-2 rounded-lg text-sm font-semibold transition-all active:scale-95 shadow-md shadow-blue-900/10"
              id="cta-hire-me"
            >
              Hire Me
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-xs transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Side Navigation Drawer */}
      <aside 
        className={`fixed top-0 left-0 h-full w-80 z-[70] bg-white shadow-2xl transition-transform duration-300 ease-in-out flex flex-col p-6 rounded-r-xl ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        id="navigation-drawer"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between pb-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 border border-gray-200 shadow-xs">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYIt7K4pG6yVamAx_UWMo1NsGBMAvuZXaWH1VY2JrCH54lwD1bPczXbMnx_FQOD7EqEJKkCQxmPmeuj_uqRLRdS6TrItll1bUpsfvBMN9V4Cb45y2Idw-RGG1_g4RBiCP5zBUbb0rfnibUkPTttow97RKAJVIAfbLwMKp627Pf2pSwpzcYhzeMVvVrYqFCdGhBpkh6T6yp9W9c6iWK14viMywqD0w1qq7NA6qMyZ23OcjlkGhbptP64w" 
                alt="Alissa Nabila" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-[#022448]">Alissa Nabila</h2>
              <p className="font-sans text-xs text-gray-500">Professional Accountant</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-all"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Navigation Links */}
        <nav className="flex-1 py-6 flex flex-col gap-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-4 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-[#d6e0f1]/50 text-[#022448]'
                    : 'text-gray-500 hover:bg-gray-50 hover:text-[#022448]'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#022448]' : 'text-gray-400'}`} />
                <span>{item.label}</span>
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#C9A227]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Drawer Footer */}
        <div className="pt-6 border-t border-gray-100 flex flex-col gap-2">
          <p className="text-[11px] text-gray-400 text-center">
            © 2026 Alissa Nabila Binti Mat Naim
          </p>
        </div>
      </aside>
    </>
  );
}
