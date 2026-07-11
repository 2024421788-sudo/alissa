import { motion } from 'motion/react';
import { ShieldAlert, CheckCircle, HelpCircle, TrendingUp, ChevronRight, Award, Landmark, BookOpen, Brain, Users, Scale, ShieldCheck } from 'lucide-react';

export default function AboutView() {
  const timelineMilestones = [
    {
      year: '2023',
      title: 'Kolej Matrikulasi Pahang',
      subtitle: 'Foundation in Accounting and Finance',
      description: 'Acquired core pre-university foundations in accounting methodology, macro/microeconomics, and commercial mathematical frameworks.',
    },
    {
      year: '2024',
      title: 'Universiti Teknologi MARA (UiTM)',
      subtitle: 'Bachelor of Accounting (Hons.) Degree Program',
      description: 'Admitted to the highly-regarded corporate ledger training path, focusing on MFRS standards, analytics, and tax regulations.',
    },
    {
      year: 'Future',
      title: 'Audit Associate',
      subtitle: 'Aspiring to join Big 4 or leading global firms',
      description: 'Aiming to contribute rigorous compliance checking, systematic audit trail inspection, and strategic fiscal transparency at a premier firm.',
    },
  ];

  const coreValues = [
    {
      title: 'Integrity',
      desc: 'Upholding the highest ethical standards in every financial reporting and auditing task.',
      icon: Scale,
    },
    {
      title: 'Attention to Detail',
      desc: 'Meticulous verification of data to ensure precision and compliance with accounting standards.',
      icon: Award,
    },
    {
      title: 'Continuous Learning',
      desc: 'Proactively staying ahead of evolving accounting technologies and regulatory changes.',
      icon: BookOpen,
    },
    {
      title: 'Reliability',
      desc: 'Consistently delivering accurate results within stringent deadlines in high-pressure environments.',
      icon: ShieldCheck,
    },
    {
      title: 'Analytical Thinking',
      desc: 'Solving complex financial problems through data-driven analysis and logical deduction.',
      icon: Brain,
    },
    {
      title: 'Team Collaboration',
      desc: 'Fostering a productive environment through clear communication and shared accountability.',
      icon: Users,
    },
  ];

  return (
    <div className="space-y-20 py-8">
      {/* Hero Profile Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto px-6">
        
        {/* Left Column - Studio Portrait Image */}
        <motion.div 
          className="lg:col-span-5 relative"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="aspect-[4/5] rounded-xl border border-gray-100 bg-white shadow-md overflow-hidden group relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfW45diH1qmfNHs49cdxu7evUI-QJxpHB3WDfCLG0TXAGVm1sSrIuYDHEy_zNNOST2RjvLplKP8QLo-hvKsvNRf_p69TWkq7Ce9_X9WbstCPt1LJ1uN1m-0fetvDeO8CowVmbWdtxc5Tc23IAWjC7OENw667YifTvB12jlHI933M5Hq0X1AP7-SXnuS1ob_mElfo6PkfGuPCVbi8LEWb3qE99QnFNhPK7bTnx_3BmnMzHnq-S7nyX1xA" 
              alt="Alissa Nabila Professional Portrait" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
            />
          </div>
          {/* Subtle Decorative Element */}
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#cea72c]/10 -z-10 rounded-full blur-2xl" />
        </motion.div>

        {/* Right Column - Core Profile */}
        <motion.div 
          className="lg:col-span-7 space-y-6"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#d6e0f1]/50 text-[#022448] rounded-full text-xs font-semibold uppercase tracking-wider">
            <CheckCircle className="w-4 h-4 text-[#C9A227]" />
            About Me
          </div>
          
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#022448] leading-tight">
            Precision in Numbers, Clarity in Growth.
          </h1>
          
          <p className="font-sans text-base sm:text-lg text-gray-500 leading-relaxed">
            I am currently pursuing a Bachelor of Accounting (Hons.) at Universiti Teknologi MARA (UiTM). I enjoy analysing financial information, preparing audit documentation, solving accounting problems and learning accounting technologies. I am passionate about continuous improvement and aspire to build a successful career in auditing, financial reporting and corporate finance.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
            <div className="space-y-1">
              <span className="text-[11px] font-bold tracking-wider text-gray-400 uppercase">Qualification</span>
              <p className="text-lg font-bold text-[#022448] font-display">Bachelor of Accounting (Hons.)</p>
            </div>
            <div className="space-y-1">
              <span className="text-[11px] font-bold tracking-wider text-gray-400 uppercase">Aspiration</span>
              <p className="text-lg font-bold text-[#022448] font-display">Chartered Accountant</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Career Timeline Section */}
      <section className="bg-white border-y border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#022448]">
              Professional Journey
            </h2>
            <div className="h-1 w-16 bg-[#cea72c] mx-auto mt-3 rounded-full" />
          </div>

          <div className="max-w-3xl mx-auto relative pl-6 md:pl-0">
            {/* Timeline dotted line vertical alignment */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-dashed border-l-2 border-dashed border-[#022448]/20 -translate-x-1/2" />
            
            {timelineMilestones.map((milestone, index) => {
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={index} 
                  className={`relative mb-12 flex flex-col md:flex-row md:justify-between items-start md:items-center ${
                    isEven ? '' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Outer card info content block */}
                  <motion.div 
                    className={`md:w-[44%] bg-gray-50 border border-gray-100 p-6 rounded-xl relative ${
                      isEven ? 'md:text-right' : 'md:text-left'
                    }`}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <span className="inline-block text-xs font-bold text-[#755b00] bg-[#ffe08e] px-2.5 py-1 rounded">
                      {milestone.year}
                    </span>
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#022448] mt-3">
                      {milestone.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#C9A227] mt-0.5 mb-2">
                      {milestone.subtitle}
                    </p>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {milestone.description}
                    </p>
                  </motion.div>

                  {/* Circle Pin node locator */}
                  <div className="absolute left-6 md:left-1/2 w-4 h-4 bg-[#022448] border-4 border-white rounded-full -translate-x-1/2 shadow-xs z-10" />

                  {/* Empty side space container */}
                  <div className="md:w-[44%] hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Professional Core Values Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl text-center md:text-left">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#022448] mb-3">
              Professional Core Values
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              The fundamental principles that guide my approach to financial analysis, regulatory compliance, and corporate decision-making.
            </p>
          </div>
          <div className="hidden md:block h-px flex-1 bg-gray-100 mb-4 mx-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreValues.map((val, index) => {
            const Icon = val.icon;
            return (
              <motion.div 
                key={index}
                className="p-6 bg-white border border-gray-100 rounded-xl hover:shadow-md hover:border-[#cea72c] transition-all duration-300 group"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <div className="w-12 h-12 rounded-lg bg-[#022448]/10 flex items-center justify-center mb-4 group-hover:bg-[#022448] transition-all duration-300">
                  <Icon className="w-5 h-5 text-[#022448] group-hover:text-white transition-colors" />
                </div>
                <h4 className="font-display text-base font-bold text-[#022448] mb-2">
                  {val.title}
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {val.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Career Goal Section (Premium Card) */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="relative overflow-hidden bg-[#022448] text-white rounded-2xl p-8 sm:p-12 shadow-lg">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#cea72c]/10 -mr-32 -mt-32 rounded-full blur-3xl" />
          
          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-10">
            
            <div className="flex-1 space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-white">
                My Long-term Vision
              </h2>
              <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
                I aspire to build a distinguished career in auditing and financial reporting, eventually transitioning into strategic corporate finance. My goal is to leverage my analytical skills to provide insights that drive sustainable business growth while ensuring absolute financial transparency for stakeholders.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-100 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                  <CheckCircle className="w-4 h-4 text-[#ffe08e]" />
                  <span>Audit Excellence</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-100 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                  <CheckCircle className="w-4 h-4 text-[#ffe08e]" />
                  <span>Financial Integrity</span>
                </div>
              </div>
            </div>

            <div className="hidden lg:block w-px h-32 bg-white/15" />

            <div className="bg-white text-[#022448] p-6 rounded-xl max-w-sm w-full shadow-md">
              <div className="mb-4">
                <span className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Target Role</span>
                <p className="text-base sm:text-lg font-bold text-[#022448] font-display leading-tight mt-1">
                  Financial Controller / Audit Partner
                </p>
              </div>
              <div className="h-px bg-gray-100 my-4" />
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold tracking-wider text-gray-400 uppercase">Timeline</span>
                  <span className="text-xs font-bold text-gray-600 mt-0.5">10-Year Plan</span>
                </div>
                <div className="w-10 h-10 bg-[#cea72c]/10 text-[#755b00] rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
