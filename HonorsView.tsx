import { motion } from 'motion/react';
import { Award, ShieldAlert, Sparkles, Trophy, CheckSquare, Star, ArrowUpRight, Heart, HeartHandshake } from 'lucide-react';

export default function HonorsView() {
  const honorsHighlights = [
    { label: 'GLOBAL RANKING', value: 'Top 5%', desc: 'Academic Percentile Standings' },
    { label: 'AWARDS RECEIVED', value: '08 +', desc: 'University and Case Study Recognitions' },
    { label: 'PROFESSIONAL CERTS', value: '12 +', desc: 'Industry Software & Standards Mastery' },
  ];

  const mainAwards = [
    {
      title: 'Dean\'s List Award (Semester 1 & 2)',
      institution: 'Universiti Teknologi MARA (UiTM)',
      description: 'Awarded for achieving academic Excellence in core Bachelor of Accounting subjects (GPA above 3.50), reflecting a solid work ethic and analytical precision.',
      badge: 'Academic Honor',
    },
    {
      title: 'UiTM Excellence Track Program (ETP)',
      institution: 'UiTM Faculty of Accountancy',
      description: 'Admitted to an exclusive fast-track leadership development module for high-performing accounting undergraduates. Focuses on advanced case analysis, regulatory simulation, and direct mentorship from top audit executives.',
      badge: 'Strategic Cohort',
    },
  ];

  const coreCerts = [
    { title: 'SQL Accounting Certificate', provider: 'SQL software provider', result: 'Distinction Mastery' },
    { title: 'MFRS Framework Competence', provider: 'Faculty Panel', result: '98% Grade Average' },
    { title: 'Data Analytics for Auditors', provider: 'Joint University Workshop', result: 'Certified Professional' },
    { title: 'Excel for Financial Analytics', provider: 'Corporate Skills Center', result: 'Advanced Certified' },
  ];

  const journeyMilestones = [
    { date: 'Dec 2024', event: 'First Dean\'s List Semester Award Conferred' },
    { date: 'May 2025', event: 'Selected for UiTM Excellence Track Cohort' },
    { date: 'Oct 2025', event: 'SQL Accounting Certification - Earned Distinction Grade' },
    { date: 'Jan 2026', event: 'Second Dean\'s List Honors Commended' },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Header section */}
      <section className="text-center max-w-3xl mx-auto px-6">
        <span className="font-sans text-xs font-bold text-[#755b00] tracking-widest uppercase mb-3 block">
          Honors &amp; Accolades
        </span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#022448] mb-4">
          Journey of Excellence
        </h1>
        <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
          Celebrating a commitment to scholastic distinction, industry certifications, and leadership training programs designed to forge top-tier financial strategists.
        </p>
      </section>

      {/* Highlights metrics cards */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {honorsHighlights.map((hl, index) => (
          <motion.div
            key={index}
            className="bg-white border border-gray-100 p-6 rounded-xl shadow-xs text-center hover:border-amber-100 hover:shadow-md transition-all group"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <div className="w-10 h-10 rounded bg-[#cea72c]/15 text-[#755b00] flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
              <Trophy className="w-5 h-5" />
            </div>
            <p className="font-sans text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">
              {hl.label}
            </p>
            <p className="font-display text-xl sm:text-2xl font-bold text-[#022448]">
              {hl.value}
            </p>
            <p className="text-xs text-gray-400 mt-2">
              {hl.desc}
            </p>
          </motion.div>
        ))}
      </section>

      {/* Main Awards Cards */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        {mainAwards.map((award, index) => (
          <motion.div
            key={index}
            className="bg-white border border-gray-100 p-8 rounded-2xl relative overflow-hidden shadow-xs hover:shadow-lg hover:border-[#cea72c] transition-all flex flex-col justify-between"
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Soft backdrop radial bloom */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#cea72c]/5 rounded-full blur-2xl" />
            
            <div className="space-y-4">
              <span className="inline-block text-[10px] font-bold text-[#755b00] bg-[#cea72c]/10 px-2.5 py-1 rounded uppercase tracking-wider">
                {award.badge}
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#022448]">
                {award.title}
              </h3>
              <p className="text-xs font-semibold text-[#C9A227]">
                {award.institution}
              </p>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                {award.description}
              </p>
            </div>

            <div className="pt-6 border-t border-gray-50 mt-6 flex justify-between items-center text-xs text-gray-400">
              <span className="flex items-center gap-1.5 font-semibold text-gray-500">
                <Star className="w-4 h-4 text-[#C9A227] fill-[#C9A227]" />
                Distinguished Standing
              </span>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Professional Certifications lists */}
      <section className="bg-gray-50 border-y border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h3 className="font-display text-2xl font-bold text-[#022448]">
              Professional Certifications
            </h3>
            <div className="h-1 w-16 bg-[#cea72c] mx-auto mt-3 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreCerts.map((cert, index) => (
              <div 
                key={index}
                className="bg-white border border-gray-100 p-6 rounded-xl hover:shadow-md transition-all hover:border-[#cea72c] group"
              >
                <div className="w-10 h-10 bg-gray-50 text-[#022448] group-hover:bg-[#022448] group-hover:text-white rounded-lg flex items-center justify-center mb-4 transition-all">
                  <CheckSquare className="w-5 h-5" />
                </div>
                <h4 className="font-display text-sm font-bold text-[#022448]">
                  {cert.title}
                </h4>
                <p className="text-[11px] text-gray-400 mt-1">
                  {cert.provider}
                </p>
                <div className="mt-4 pt-3 border-t border-gray-50 flex justify-between items-center">
                  <span className="text-[10px] font-bold text-[#755b00] bg-[#cea72c]/10 px-2.5 py-0.5 rounded uppercase">
                    {cert.result}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section of Honors achievements */}
      <section className="max-w-3xl mx-auto px-6">
        <h3 className="font-display text-lg font-bold text-[#022448] mb-8 border-l-4 border-[#cea72c] pl-4">
          Scholastic Milestones
        </h3>
        
        <div className="relative border-l border-gray-200 pl-6 space-y-8">
          {journeyMilestones.map((ms, index) => (
            <div key={index} className="relative">
              {/* Dotted indicator bubble */}
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 bg-white border-2 border-[#022448] rounded-full flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-[#cea72c] rounded-full" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-gray-400 tracking-wider block">
                  {ms.date}
                </span>
                <p className="text-xs sm:text-sm font-semibold text-[#022448]">
                  {ms.event}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
