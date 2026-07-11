import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, CheckCircle, Percent, Settings, Database, Code, Briefcase, Sparkles, Star } from 'lucide-react';

export default function SkillsView() {
  const [userRating, setUserRating] = useState<number | null>(null);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [voted, setVoted] = useState(false);

  const accountingSkills = [
    {
      name: 'Financial Reporting',
      checklists: ['Double-Entry Ledger Accounting', 'Trial Balance & Adjusting Entries', 'MFRS Standards Compliance'],
    },
    {
      name: 'Auditing Core',
      checklists: ['Audit Workpapers Documentation', 'Internal Control Assessments', 'Substantive Analytical Testing'],
    },
    {
      name: 'Taxation & Computation',
      checklists: ['SME Tax Returns Computation', 'SST Regulations & Compliance', 'Deferred Tax Estimations'],
    },
    {
      name: 'Financial Analysis',
      checklists: ['Variance Analysis & Forecasting', 'Working Capital Management', 'Budgetary Controls'],
    },
  ];

  const technicalSkills = [
    { name: 'Microsoft Excel (Advanced)', level: 92, label: 'Expert', desc: 'VLOOKUP, Pivot Tables, Macros, Financial modeling formulas' },
    { name: 'SQL Accounting Software', level: 88, label: 'Advanced', desc: 'SME ledger operations, invoicing, tax transaction entries' },
    { name: 'Million Accounting', level: 80, label: 'Proficient', desc: 'General ledger, inventory accounting, debtor control reports' },
    { name: 'Data Analysis Tools', level: 75, label: 'Proficient', desc: 'Clean, filter, join and analyze raw business financial ledger CSVs' },
  ];

  const softSkills = [
    { title: 'Professional Communication', desc: 'Synthesizing complex audit exceptions into clear corporate briefing papers.' },
    { title: 'Cross-functional Collaboration', desc: 'Working alongside legal, operational, and financial teams to align on compliance.' },
    { title: 'Strategic Problem Solving', desc: 'Spotting discrepancies in ledger adjustments and tracing their operational root cause.' },
  ];

  const handleRatingClick = (idx: number) => {
    setUserRating(idx);
    setVoted(true);
  };

  return (
    <div className="space-y-16 py-8">
      {/* Header section */}
      <section className="text-center max-w-3xl mx-auto px-6">
        <span className="font-sans text-xs font-bold text-[#755b00] tracking-widest uppercase mb-3 block">
          Core Competencies
        </span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#022448] mb-4">
          Expertise &amp; Strategic Skillsets
        </h1>
        
        {/* Experience details header card */}
        <div className="flex justify-center gap-6 mt-6">
          <div className="text-left border-r border-gray-200 pr-6">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Accounting Focus</span>
            <p className="text-base font-bold text-[#022448]">Audit &amp; Tax</p>
          </div>
          <div className="text-left">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Tools Mastered</span>
            <p className="text-base font-bold text-[#755b00]">12 + Industry Standard</p>
          </div>
        </div>
      </section>

      {/* Grid: Accounting Core Skills with checkmarks */}
      <section className="max-w-7xl mx-auto px-6">
        <h3 className="font-display text-lg font-bold text-[#022448] mb-8 border-l-4 border-[#cea72c] pl-4">
          Core Accounting Disciplines
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {accountingSkills.map((domain, index) => (
            <motion.div 
              key={index}
              className="bg-white border border-gray-100 p-6 rounded-xl hover:shadow-md hover:border-[#cea72c] transition-all duration-300"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <h4 className="font-display text-base font-bold text-[#022448] mb-4 pb-2 border-b border-gray-50 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#C9A227]" />
                {domain.name}
              </h4>
              <ul className="space-y-3">
                {domain.checklists.map((check, cidx) => (
                  <li key={cidx} className="flex items-start gap-2 text-xs text-gray-500 leading-normal">
                    <span className="w-1.5 h-1.5 bg-[#cea72c] rounded-full mt-1.5 flex-shrink-0" />
                    <span>{check}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Grid Layout: Digital Skills & Soft Skills */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Technical & Digital Proficiency - Left 7 Cols */}
        <div className="lg:col-span-7 space-y-8">
          <h3 className="font-display text-lg font-bold text-[#022448] border-l-4 border-[#cea72c] pl-4">
            Digital &amp; Data Proficiency
          </h3>
          
          <div className="space-y-6">
            {technicalSkills.map((tech, index) => (
              <div key={index} className="space-y-2 bg-white border border-gray-50 p-4 rounded-xl shadow-xs">
                <div className="flex justify-between items-baseline">
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm font-bold text-gray-700">{tech.name}</span>
                    <span className="text-[10px] font-semibold text-gray-400 bg-gray-50 px-2 py-0.5 rounded border border-gray-100 uppercase">
                      {tech.label}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[#C9A227]">{tech.level}%</span>
                </div>
                {/* Progress slide track */}
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-[#022448]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${tech.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </div>
                <p className="text-[11px] text-gray-400">
                  {tech.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Strengths & Soft Skills - Right 5 Cols */}
        <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
          <div className="space-y-8">
            <h3 className="font-display text-lg font-bold text-[#022448] border-l-4 border-[#cea72c] pl-4">
              Professional Strengths
            </h3>
            
            <div className="space-y-6">
              {softSkills.map((soft, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-[#cea72c]/10 text-[#755b00] flex items-center justify-center flex-shrink-0 text-xs font-bold font-display">
                    0{index + 1}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-gray-700">{soft.title}</h4>
                    <p className="text-xs text-gray-400 leading-normal">{soft.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Rating Quote Widget */}
          <div className="bg-[#022448] text-white p-6 rounded-xl relative overflow-hidden shadow-xs border border-white/5 mt-8">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-12 -mt-12 blur-lg" />
            <span className="text-[10px] font-bold text-[#ffe08e] tracking-wider uppercase mb-1.5 block">Commitment to Excellence</span>
            <p className="font-display text-xs italic text-blue-100 mb-4 leading-relaxed">
              "Excellence is not an act, but a habit. I audit with integrity and report with clarity."
            </p>
            
            {/* Interactive Rating stars */}
            <div className="pt-3 border-t border-white/10">
              <p className="text-[10px] text-gray-300 mb-2">Rate her skills portfolio confidence:</p>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    onClick={() => handleRatingClick(val)}
                    onMouseEnter={() => setHoveredRating(val)}
                    onMouseLeave={() => setHoveredRating(null)}
                    disabled={voted}
                    className={`p-1 rounded transition-all cursor-pointer ${voted ? 'opacity-80' : 'hover:scale-110 active:scale-95'}`}
                  >
                    <Star 
                      className={`w-5 h-5 transition-all ${
                        (hoveredRating !== null ? val <= hoveredRating : val <= (userRating || 5))
                          ? 'text-[#C9A227] fill-[#C9A227]' 
                          : 'text-gray-400'
                      }`} 
                    />
                  </button>
                ))}
                {voted && (
                  <span className="text-[11px] font-semibold text-[#ffe08e] ml-2 animate-pulse">
                    Thank you!
                  </span>
                )}
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
