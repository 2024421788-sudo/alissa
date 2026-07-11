import { motion } from 'motion/react';
import { Award, BookOpen, GraduationCap, CheckCircle, Star, Calendar, Landmark, MapPin } from 'lucide-react';

export default function EducationView() {
  const academicHighlights = [
    { label: 'Current CGPA (UiTM)', value: '3.48 / 4.00', desc: 'Bachelor of Accounting Honors' },
    { label: 'Matriculation CGPA', value: '3.96 / 4.00', desc: 'Kolej Matrikulasi Pahang Major' },
    { label: 'Recognition', value: 'Dean\'s List x2', desc: 'Academic Distinction Semesters 1 & 2' },
  ];

  const developmentCerts = [
    { title: 'MFRS Framework', desc: 'Advanced Proficiency', detail: 'Standards compliance training' },
    { title: 'Audit Simulation', desc: 'UiTM Excellence Track', detail: 'Practical file review workshop' },
    { title: 'Tax Computation', desc: 'Malaysian Tax Law', detail: 'Corporate tax compliance mastery' },
    { title: 'Corporate Governance', desc: 'Academic Workshop', detail: 'Ethics and directorship guidelines' },
  ];

  return (
    <div className="space-y-16 py-8">
      {/* Header section */}
      <section className="text-center max-w-3xl mx-auto px-6">
        <span className="font-sans text-xs font-bold text-[#755b00] tracking-widest uppercase mb-3 block">
          Academic Excellence
        </span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#022448] mb-4">
          Education Pathway
        </h1>
        <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
          Building a rigorous foundation in accounting, financial management, and corporate strategy through Malaysia's leading academic institutions.
        </p>
      </section>

      {/* KPI Highlight Widgets */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {academicHighlights.map((highlight, index) => (
          <motion.div
            key={index}
            className="bg-white border border-gray-100 p-6 rounded-xl shadow-xs hover:shadow-md hover:border-blue-100 transition-all text-center"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <p className="font-sans text-xs font-semibold text-gray-400 mb-1 uppercase tracking-wider">
              {highlight.label}
            </p>
            <p className={`font-display text-xl sm:text-2xl font-bold ${index === 2 ? 'text-[#755b00]' : 'text-[#022448]'}`}>
              {highlight.value}
            </p>
            <p className="text-xs text-gray-400 mt-2">
              {highlight.desc}
            </p>
          </motion.div>
        ))}
      </section>

      {/* Timeline Section */}
      <section className="max-w-7xl mx-auto px-6 relative">
        
        {/* Timeline main vertical stem line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-100 -translate-x-1/2" />

        {/* Card 1: UiTM */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 items-center">
          {/* Node pointers */}
          <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#022448] border-4 border-white z-10" />
          
          {/* Left Column Image (Hidden on mobile) */}
          <motion.div 
            className="hidden md:block col-start-1 pr-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="rounded-xl overflow-hidden aspect-video shadow-md grayscale hover:grayscale-0 transition-all duration-500 border border-gray-100">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmHCEuyHhTCiq29fHDeQcG7pNxjIMq4PZLtHhvy-R9pQ5ADpnRMRVwBAIeS5muAo5GxlP4UCtH2vt9LlTbu6dVVTXGNk7DNYyyxbBW9ROKyiZVhKFYtgW3QF4X-fGZKCTBr_thXW9_wWWDnSYrfeMWcifUc11hio0hCTh6_e99s6mvHRqwv_8hhrQHAFoissszNPSQ9bZIi-8GQkw0BooEzJopaX6MWk-QD6N5qz1Vc3El4Tbh8Oo63w" 
                alt="UiTM Campus Building" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right Column Content */}
          <motion.div 
            className="md:col-start-2 pl-12 md:pl-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white border border-gray-100 p-6 rounded-xl shadow-xs hover:shadow-md transition-all">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#d6e0f1]/50 text-[#022448] text-xs font-semibold rounded-full mb-2">
                    <Calendar className="w-3.5 h-3.5" />
                    October 2024 – Present
                  </span>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[#022448]">
                    Universiti Teknologi MARA (UiTM)
                  </h2>
                  <p className="font-sans text-sm text-gray-500 font-semibold mt-0.5">
                    Bachelor of Accounting (Hons.)
                  </p>
                </div>
                <div className="w-12 h-12 bg-gray-50 rounded-lg border border-gray-100 flex items-center justify-center flex-shrink-0 text-[#022448]">
                  <GraduationCap className="w-6 h-6" />
                </div>
              </div>

              {/* Achievements details pills */}
              <div className="flex flex-wrap gap-2.5 mb-5">
                <div className="flex items-center gap-1.5 px-3 py-1 bg-[#cea72c]/10 rounded-full">
                  <Star className="w-3.5 h-3.5 text-[#755b00]" />
                  <span className="text-xs font-semibold text-[#755b00]">Dean's List Semester 1</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-[#cea72c]/10 rounded-full">
                  <Star className="w-3.5 h-3.5 text-[#755b00]" />
                  <span className="text-xs font-semibold text-[#755b00]">Dean's List Semester 2</span>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4">
                <p className="text-xs font-bold text-[#022448] mb-2 uppercase tracking-wider">
                  Core Disciplines:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {['Financial Reporting', 'Auditing', 'Taxation', 'Corporate Finance', 'MFRS', 'Accounting Info Systems'].map((subject, sidx) => (
                    <span 
                      key={sidx}
                      className="px-2.5 py-1 bg-gray-50 border border-gray-100 text-xs text-gray-500 rounded"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Card 2: Kolej Matrikulasi Pahang */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 items-center">
          {/* Node pointers */}
          <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gray-300 border-4 border-white z-10" />
          
          {/* Left Column Content */}
          <motion.div 
            className="col-start-1 pl-12 md:pl-0 md:pr-8 md:text-right order-2 md:order-1"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white border border-gray-100 p-6 rounded-xl shadow-xs hover:shadow-md transition-all">
              <div className="flex flex-col md:flex-row-reverse md:items-start justify-between gap-4 mb-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#d6e0f1]/50 text-[#022448] text-xs font-semibold rounded-full mb-2">
                    <Calendar className="w-3.5 h-3.5" />
                    July 2023 – May 2024
                  </span>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[#022448]">
                    Kolej Matrikulasi Pahang
                  </h2>
                  <p className="font-sans text-sm text-gray-500 font-semibold mt-0.5">
                    Accounting Major
                  </p>
                </div>
                <div className="w-12 h-12 bg-gray-50 rounded-lg border border-gray-100 flex items-center justify-center flex-shrink-0 text-[#022448]">
                  <BookOpen className="w-6 h-6" />
                </div>
              </div>

              <div className="my-4 flex md:justify-end">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#022448] text-white rounded-lg">
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-100">Final CGPA</span>
                  <span className="font-display text-lg font-bold">3.96</span>
                </div>
              </div>

              <p className="text-xs text-gray-500 leading-relaxed">
                Completed intensive pre-university accounting modules with focus on fundamental auditing principles, commercial math, and commercial law.
              </p>
            </div>
          </motion.div>

          {/* Right Column Image (Hidden on mobile) */}
          <motion.div 
            className="hidden md:block col-start-2 pl-8 order-1 md:order-2"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="rounded-xl overflow-hidden aspect-video shadow-md grayscale hover:grayscale-0 transition-all duration-500 border border-gray-100">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2cpanV56K5-dlprdZ_kHMnk9K1I4ytFXkmSBb3zdfrmHscUjSU1t-qdeRhth5-LbESTt11HE6ETOU_7SRDje8ij2AplENa0XcR1lwAjK5yRsaml5-FRso_WgFoDX1qxpTNbTu6_uFtBC07mrpU7OOSEH8aMtZtSs2SEmkJVMh6NCZAYsPzi_FdfQmd_KoNrHYaSHVUyvqIVG2gqxjPxuPuD3ZDplsxiom9WHP9gtgCsZeONeBBAy91g" 
                alt="Study Desk and Ledger" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

      </section>

      {/* Certifications/Professional Development Section */}
      <section className="max-w-7xl mx-auto px-6 pt-4">
        <h3 className="font-display text-xl font-bold text-[#022448] mb-8 border-l-4 border-[#cea72c] pl-4">
          Continuing Professional Development
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {developmentCerts.map((cert, index) => (
            <motion.div 
              key={index}
              className="p-5 bg-gray-50 rounded-xl border border-gray-100 hover:bg-white hover:shadow-md transition-all duration-300 flex flex-col"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <div className="w-8 h-8 rounded bg-[#cea72c]/10 text-[#755b00] flex items-center justify-center mb-4">
                <CheckCircle className="w-4.5 h-4.5" />
              </div>
              <h4 className="font-display text-sm font-bold text-[#022448]">
                {cert.title}
              </h4>
              <p className="text-xs text-[#755b00] font-semibold mt-1">
                {cert.desc}
              </p>
              <p className="text-[11px] text-gray-400 mt-2">
                {cert.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
