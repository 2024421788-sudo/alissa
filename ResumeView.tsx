import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Mail, MapPin, Linkedin, Search, Filter, CheckCircle, Clock } from 'lucide-react';

export default function ResumeView() {
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYearFilter, setSelectedYearFilter] = useState('All');

  const resumeData = {
    name: 'ALISSA NABILA BINTI MAT NAIM',
    title: 'Bachelor of Accounting (Hons.) Student',
    email: 'alissa.nabila098@gmail.com',
    location: 'Selangor, Malaysia',
    linkedin: 'linkedin.com/in/alissa-nabila',
    summary: 'Highly analytical and detail-oriented Bachelor of Accounting (Hons.) undergraduate at UiTM. Proactively skilled in financial reporting, auditing mock documentation, and corporate taxation. Confident in Microsoft Excel, SQL Accounting software, and Malaysian MFRS regulatory guidelines. Committed to continuous learning, absolute ethical compliance, and high-quality collaborative results.',
  };

  const achievements = [
    { year: '2026', title: 'Dean\'s List Semester 2', type: 'Academic', detail: 'Conferred Academic Distinction for exceeding GPA 3.50 benchmarks at UiTM.' },
    { year: '2025', title: 'Dean\'s List Semester 1', type: 'Academic', detail: 'Conferred Academic Distinction for academic performance at UiTM.' },
    { year: '2025', title: 'SQL Accounting Certificate', type: 'Professional', detail: 'Earned Distinction grade representing master-level system competencies.' },
    { year: '2024', title: 'Matriculation Major Graduation', type: 'Academic', detail: 'Completed Pahang Matriculation pre-university modules earning CGPA 3.96.' },
    { year: '2023', title: 'University Admissions Scholar', type: 'Scholarship', detail: 'Selected among top 5% national applicants to the UiTM Accounting cohort.' },
  ];

  const handleDownload = () => {
    setDownloading(true);
    setDownloadSuccess(false);
    
    setTimeout(() => {
      setDownloading(false);
      setDownloadSuccess(true);
      
      // Auto-dismiss success message
      setTimeout(() => setDownloadSuccess(false), 4000);

      // Create a mock resume download file download triggering
      const element = document.createElement("a");
      const file = new Blob([
        `ALISSA NABILA BINTI MAT NAIM - RESUME EXPORT\n` +
        `-----------------------------------------\n` +
        `Title: ${resumeData.title}\n` +
        `Email: ${resumeData.email}\n` +
        `Location: ${resumeData.location}\n` +
        `LinkedIn: ${resumeData.linkedin}\n\n` +
        `SUMMARY\n` +
        `=======\n` +
        `${resumeData.summary}\n\n` +
        `ACHIEVEMENTS\n` +
        `============\n` +
        achievements.map(a => `[${a.year}] - ${a.title} (${a.type}): ${a.detail}`).join('\n')
      ], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = "Alissa_Nabila_Accounting_Resume.txt";
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 2000);
  };

  const filteredAchievements = achievements.filter(ach => {
    const matchesSearch = ach.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ach.detail.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          ach.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesYear = selectedYearFilter === 'All' || ach.year === selectedYearFilter;
    return matchesSearch && matchesYear;
  });

  return (
    <div className="space-y-16 py-8">
      {/* Header section */}
      <section className="text-center max-w-3xl mx-auto px-6">
        <span className="font-sans text-xs font-bold text-[#755b00] tracking-widest uppercase mb-3 block">
          Curriculum Vitae
        </span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#022448] mb-4">
          Professional Resume
        </h1>
        <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
          Review Alissa's comprehensive achievements, professional background, academic milestones, and download a copy for offline vetting.
        </p>
      </section>

      {/* Main Resume Card Shell */}
      <section className="max-w-4xl mx-auto px-6">
        <div className="bg-white border border-gray-100 rounded-2xl shadow-md overflow-hidden">
          
          {/* Resume Header Area */}
          <div className="bg-[#022448] text-white p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#cea72c]/10 rounded-full blur-2xl" />
            
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="space-y-2">
                <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white uppercase">
                  {resumeData.name}
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-[#ffe08e] tracking-wider uppercase">
                  {resumeData.title}
                </p>
              </div>

              {/* Action Trigger Buttons */}
              <div className="flex-shrink-0 flex items-center gap-3">
                <button
                  onClick={handleDownload}
                  disabled={downloading}
                  className="bg-[#C9A227] hover:bg-[#b08c1d] text-[#001c3b] px-6 py-3 rounded-lg text-xs font-bold transition-all hover:shadow-lg active:scale-95 flex items-center gap-2 cursor-pointer disabled:opacity-80"
                >
                  {downloading ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-[#001c3b] border-t-transparent rounded-full animate-spin" />
                      Exporting...
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      Download Resume (TXT)
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick Contacts details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 mt-8 border-t border-white/10 text-xs text-blue-100">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#ffe08e]" />
                <span>{resumeData.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#ffe08e]" />
                <span>{resumeData.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Linkedin className="w-4 h-4 text-[#ffe08e]" />
                <a href={`https://${resumeData.linkedin}`} target="_blank" rel="noreferrer" className="hover:underline">
                  {resumeData.linkedin}
                </a>
              </div>
            </div>
          </div>

          {/* Feedback banners */}
          <AnimatePresence>
            {downloadSuccess && (
              <motion.div 
                className="bg-green-50 border-b border-green-100 p-4 flex items-center gap-3 text-green-800 text-xs"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <CheckCircle className="w-4.5 h-4.5 text-green-600 flex-shrink-0" />
                <span>Resume file exported successfully! Thank you for downloading Alissa's profile.</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Resume Body Area */}
          <div className="p-8 sm:p-12 space-y-10">
            
            {/* Professional Summary */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">
                Professional Summary
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {resumeData.summary}
              </p>
            </div>

            {/* Core Competencies list tags */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">
                Core Competencies &amp; Expertise
              </h3>
              <div className="flex flex-wrap gap-2">
                {['MFRS Accounting Standards', 'Financial Audit Simulation', 'SME Corporate Taxation', 'Double-Entry Accounting', 'Balance Sheet Reconciliations', 'Risk & Internal Controls', 'MS Excel Financial Analysis', 'SQL Ledger Entries'].map((comp, cidx) => (
                  <span 
                    key={cidx} 
                    className="px-3 py-1 bg-gray-50 border border-gray-150 text-xs text-gray-500 rounded font-semibold"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </div>

            {/* Achievements and Credentials Interactive Grid table */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-2">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                  Milestones &amp; Academic Honors
                </h3>

                {/* Filters Row */}
                <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                  <div className="relative flex-1 sm:flex-initial">
                    <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input 
                      type="text" 
                      placeholder="Search resume..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="text-xs pl-8 pr-3 py-1 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#022448] w-full"
                    />
                  </div>
                  <select 
                    value={selectedYearFilter}
                    onChange={(e) => setSelectedYearFilter(e.target.value)}
                    className="text-xs px-2.5 py-1 bg-gray-50 border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#022448]"
                  >
                    <option value="All">All Years</option>
                    <option value="2026">2026</option>
                    <option value="2025">2025</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                  </select>
                </div>
              </div>

              {/* Elegant Table / List */}
              <div className="border border-gray-100 rounded-lg overflow-hidden">
                <div className="bg-gray-50 text-left text-[10px] font-bold text-gray-400 uppercase grid grid-cols-12 px-4 py-3 border-b border-gray-100">
                  <span className="col-span-2">Year</span>
                  <span className="col-span-3">Title</span>
                  <span className="col-span-2">Category</span>
                  <span className="col-span-5">Milestone Detail</span>
                </div>
                
                <div className="divide-y divide-gray-50 text-xs text-gray-600 bg-white">
                  {filteredAchievements.length > 0 ? (
                    filteredAchievements.map((ach, aidx) => (
                      <div key={aidx} className="grid grid-cols-12 px-4 py-3 items-center hover:bg-gray-50/50 transition-colors">
                        <span className="col-span-2 font-bold text-[#755b00]">{ach.year}</span>
                        <span className="col-span-3 font-semibold text-[#022448]">{ach.title}</span>
                        <span className="col-span-2">
                          <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded text-[10px] font-semibold uppercase">
                            {ach.type}
                          </span>
                        </span>
                        <span className="col-span-5 text-gray-400 text-[11px] leading-relaxed pr-2">{ach.detail}</span>
                      </div>
                    ))
                  ) : (
                    <div className="p-6 text-center text-xs text-gray-400">
                      No matching records found.
                    </div>
                  )}
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
