import { motion } from 'motion/react';
import { ScreenTab } from '../types';
import { Award, CheckSquare, BookOpen, ChevronRight, TrendingUp, Download, Eye, ExternalLink } from 'lucide-react';

interface HomeViewProps {
  setActiveTab: (tab: ScreenTab) => void;
}

export default function HomeView({ setActiveTab }: HomeViewProps) {
  const kpiItems = [
    { label: 'CGPA', value: '3.48', detail: 'Consistent High Academic Standing', targetTab: 'education' as ScreenTab },
    { label: "DEAN'S LIST", value: '2 Semesters', detail: 'UiTM Faculty of Accountancy Honors', targetTab: 'honors' as ScreenTab },
    { label: 'SQL ACCOUNTING', value: 'Distinction', detail: 'System Certification of Mastery', targetTab: 'skills' as ScreenTab },
    { label: 'LANGUAGES', value: '3', detail: 'Malay, English, and Basic Mandarin', targetTab: 'resume' as ScreenTab },
  ];

  const featuredSkills = [
    {
      title: 'Financial Reporting',
      desc: 'Expertise in preparing accurate MFRS-compliant financial statements and ledger management.',
      icon: Award,
    },
    {
      title: 'Auditing',
      desc: 'Strong foundation in internal and external audit procedures with a keen eye for compliance.',
      icon: CheckSquare,
    },
    {
      title: 'Taxation',
      desc: 'Knowledgeable in corporate and individual tax computations and local tax regulations.',
      icon: TrendingUp,
    },
    {
      title: 'Accounting Software',
      desc: 'Proficient in SQL Accounting, Million Accounting Software, and advanced Microsoft Excel.',
      icon: BookOpen,
    },
  ];

  const handleKpiClick = (tab: ScreenTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        
        {/* Left column - Info */}
        <motion.div 
          className="flex-1 space-y-6 text-center lg:text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 bg-[#d6e0f1]/50 text-[#022448] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
            Accounting Professional
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#022448] leading-[1.1] tracking-tight">
            ALISSA NABILA BINTI MAT NAIM
          </h1>
          <p className="font-display text-lg sm:text-xl font-semibold text-[#4B5563]">
            Bachelor of Accounting (Hons.) | Universiti Teknologi MARA (UiTM)
          </p>
          <p className="font-sans text-base sm:text-lg text-gray-500 max-w-2xl leading-relaxed">
            Detail-oriented Accounting student with strong analytical thinking, auditing knowledge and financial reporting skills. Passionate about continuous learning and committed to delivering reliable, accurate and high-quality work.
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-4">
            <button
              onClick={() => setActiveTab('projects')}
              className="bg-[#022448] hover:bg-[#1e3a5f] text-white px-8 py-3.5 rounded-lg text-sm font-semibold tracking-wide transition-all hover:shadow-lg active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              Explore Portfolio
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTab('resume')}
              className="border border-gray-200 text-gray-700 hover:bg-gray-50 px-8 py-3.5 rounded-lg text-sm font-semibold tracking-wide transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </button>
          </div>
        </motion.div>

        {/* Right column - Graphic */}
        <motion.div 
          className="flex-1 w-full max-w-md lg:max-w-none relative"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Subtle Decorative Backdrop */}
          <div className="absolute -inset-4 bg-[#d6e0f1]/30 rounded-3xl opacity-60 -z-10 rotate-3 blur-sm" />
          
          <div className="aspect-square w-full rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-xl relative group">
            {/* Overlay */}
            <div className="absolute inset-0 bg-blue-900/5 group-hover:bg-transparent transition-all duration-300" />
            
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLRKAflAhb9E9p7zkfSXt1pHT_KVIiCdHm-c68mg39CMnGIHWjv9GWsMgzd0n2Wcx8qwa57SIs7P2aD2Q2VPeJnbI61s8bitDCRCIaR3gvRP6cRLCmNWGAse7jFpsaFccWPevMw9gmIOUP2Gj2CRuf9YUIG4yOofviAKSbFqapGVsm0tU4_s5uHBaxUUtOWXlXgUIyTNmDGm6ct81wcHNZO_MdCSbKZ1ycYgtESxK1aOf3fis1tqdWgg" 
              alt="Professional Accounting Analysis" 
              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
            />
          </div>
        </motion.div>
      </section>

      {/* KPI / Statistics Section */}
      <section className="bg-gray-50 border-y border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {kpiItems.map((kpi, index) => (
              <motion.button
                key={index}
                onClick={() => handleKpiClick(kpi.targetTab)}
                className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm text-center transition-all hover:-translate-y-1 hover:border-[#d6e0f1] hover:shadow-md group text-left w-full cursor-pointer"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <p className="font-sans text-xs font-semibold tracking-wider text-gray-400 mb-1 group-hover:text-[#022448] transition-colors uppercase">
                  {kpi.label}
                </p>
                <p className="font-display text-2xl sm:text-3xl font-bold text-[#022448]">
                  {kpi.value}
                </p>
                <p className="text-[11px] text-gray-400 mt-2 line-clamp-1 group-hover:text-[#C9A227]">
                  {kpi.detail} →
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Skills Section */}
      <section className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="bg-[#cea72c]/10 text-[#755b00] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-3">
            Core Expertise
          </span>
          <h2 className="font-display text-3xl font-bold text-[#022448]">
            Featured Professional Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredSkills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div 
                key={index}
                className="bg-white border border-gray-100 p-6 rounded-xl hover:border-[#cea72c] hover:shadow-md transition-all duration-300 group flex flex-col h-full"
              >
                <div className="w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center mb-5 group-hover:bg-[#cea72c]/10 transition-colors">
                  <Icon className="w-5 h-5 text-[#022448] group-hover:text-[#755b00] transition-colors" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#022448] mb-2">
                  {skill.title}
                </h3>
                <p className="font-sans text-sm text-gray-500 leading-relaxed flex-1">
                  {skill.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="bg-gray-50/50 border-t border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row justify-between items-center lg:items-end gap-4 mb-12">
            <div className="text-center sm:text-left">
              <span className="text-[#755b00] text-xs font-bold tracking-wider uppercase mb-2 block">
                Portfolio Showcase
              </span>
              <h2 className="font-display text-3xl font-bold text-[#022448]">
                Featured Advisory &amp; Reporting Projects
              </h2>
            </div>
            <button 
              onClick={() => setActiveTab('projects')}
              className="flex items-center gap-2 text-sm font-semibold text-[#022448] hover:text-[#755b00] border-b-2 border-[#1e3a5f] pb-1 hover:border-[#cea72c] transition-all cursor-pointer"
            >
              View All Projects
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Project 1 */}
            <div 
              onClick={() => setActiveTab('projects')}
              className="group cursor-pointer bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition-all"
            >
              <div className="aspect-video relative overflow-hidden bg-gray-100">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiCInww05mh-DO0LfK7RSt_Xf5F6vunFyIgqvZOkpz_zltlu5vvlEXLxD1Y2dt17uVoHxsSR2XZSMc4LvtBLGWjRNBYJrrDCkv21tOHR0b9Jro280SwtXx693DrgGSrvrF_W4a_zocXxR1MNbCyokereUXW7Zgy668-XCQPUBMfLq2Y5v0z4mZsm8RRhc01t2kaGcHUefYeNL3eElWkdDgVAXIsmNONwf_-izJ3zHMHzpVB5JdJFxMcQ" 
                  alt="Internal Control Assessment Case Study" 
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#022448]/10 group-hover:bg-transparent transition-all duration-300" />
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-3">
                  <span className="px-2.5 py-1 bg-[#d6e0f1]/50 text-[#022448] text-xs font-semibold rounded-full">
                    Audit
                  </span>
                  <span className="px-2.5 py-1 bg-[#d6e0f1]/50 text-[#022448] text-xs font-semibold rounded-full">
                    Analysis
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#022448] group-hover:text-[#755b00] transition-colors mb-2">
                  Internal Control Assessment Case Study
                </h3>
                <p className="font-sans text-sm text-gray-500 leading-relaxed">
                  Comprehensive analysis of internal control systems for a retail corporation, identifying risks and recommending mitigation strategies.
                </p>
              </div>
            </div>

            {/* Project 2 */}
            <div 
              onClick={() => setActiveTab('projects')}
              className="group cursor-pointer bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition-all"
            >
              <div className="aspect-video relative overflow-hidden bg-gray-100">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAze1IJdP6pWiptLx5Vl0_x9JDqcMYdt8fnZp9XFWlui5nh0lrnfHGUbwKPxBj-CQ1mifQrty8iwA7E6YueKaM8ZPPlLfU1e8FS1CqjnqDorRO0qBh_6-gBolbIdgFaUsYR9lQP5NyfppH61z-gnZWfoQWAPh4_SI3txA4tHFo1btQTI7ZeXhILEdBMeJmDid_0xGHVAkLQmnZz4VuK5ElEqy-rKW8HdO1h-oh1XXvrsh3fECV0fXFIkw" 
                  alt="Consolidated Financial Statement Preparation" 
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#022448]/10 group-hover:bg-transparent transition-all duration-300" />
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-3">
                  <span className="px-2.5 py-1 bg-[#d6e0f1]/50 text-[#022448] text-xs font-semibold rounded-full">
                    Financial Reporting
                  </span>
                  <span className="px-2.5 py-1 bg-[#d6e0f1]/50 text-[#022448] text-xs font-semibold rounded-full">
                    MFRS
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#022448] group-hover:text-[#755b00] transition-colors mb-2">
                  Consolidated Financial Statement Preparation
                </h3>
                <p className="font-sans text-sm text-gray-500 leading-relaxed">
                  Preparation of a full set of consolidated accounts for a manufacturing group according to current MFRS standards.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-4">
        <div className="bg-[#022448] text-white p-8 sm:p-12 md:p-16 rounded-2xl text-center space-y-6 relative overflow-hidden shadow-xl">
          {/* Decorative Circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#cea72c]/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-lg" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#d6e0f1]/10 rounded-full translate-y-1/3 -translate-x-1/4 blur-lg" />
          
          <h2 className="font-display text-3xl sm:text-4xl font-bold relative z-10 text-white">
            Interested in working together?
          </h2>
          <p className="font-sans text-base sm:text-lg text-blue-100 max-w-2xl mx-auto relative z-10 leading-relaxed">
            I am currently seeking internship or entry-level opportunities in Audit, Taxation, or General Accounting where I can apply my analytical thinking and financial skills.
          </p>
          <div className="flex justify-center pt-4 relative z-10">
            <button
              onClick={() => setActiveTab('contact')}
              className="bg-[#C9A227] hover:bg-[#b08c1d] text-[#001c3b] px-10 py-4 rounded-lg text-sm font-bold transition-all hover:shadow-lg active:scale-95 cursor-pointer"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
