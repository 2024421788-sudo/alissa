'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ScreenTab } from '../types';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HomeView from '../components/HomeView';
import AboutView from '../components/AboutView';
import EducationView from '../components/EducationView';
import SkillsView from '../components/SkillsView';
import ProjectsView from '../components/ProjectsView';
import HonorsView from '../components/HonorsView';
import ResumeView from '../components/ResumeView';
import ContactView from '../components/ContactView';

export default function Page() {
  const [activeTab, setActiveTab] = useState<ScreenTab>('home');

  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return <HomeView setActiveTab={setActiveTab} />;
      case 'about':
        return <AboutView />;
      case 'education':
        return <EducationView />;
      case 'skills':
        return <SkillsView />;
      case 'projects':
        return <ProjectsView setActiveTab={setActiveTab} />;
      case 'honors':
        return <HonorsView />;
      case 'resume':
        return <ResumeView />;
      case 'contact':
        return <ContactView />;
      default:
        return <HomeView setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf9fc] text-[#1a1c1e] selection:bg-[#cea72c]/20 selection:text-[#755b00]">
      {/* Dynamic Navigation Top App Bar Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Multi-Screen Content Frame with Page Fade/Slide Transition Animations */}
      <main className="flex-grow pt-16 flex flex-col justify-start">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="flex-1 w-full max-w-7xl mx-auto"
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Standardized Branding & Information Footer */}
      <Footer setActiveTab={setActiveTab} />
    </div>
  );
}
