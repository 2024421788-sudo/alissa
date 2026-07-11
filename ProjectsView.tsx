import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ScreenTab } from '../types';
import { Briefcase, Eye, ChevronRight, X, ShieldAlert, CheckCircle, HelpCircle, Calculator, TrendingUp, Info } from 'lucide-react';

export default function ProjectsView({ setActiveTab }: { setActiveTab: (tab: ScreenTab) => void }) {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  // Compliance Simulator State
  const [comp1, setComp1] = useState(false); // Segregation of Duties
  const [comp2, setComp2] = useState(false); // Monthly Reconciliation
  const [comp3, setComp3] = useState(false); // Authorisation Limits
  const [comp4, setComp4] = useState(false); // Dual Authentication

  // Tax Calculator State
  const [accountingProfit, setAccountingProfit] = useState<string>('500000');
  const [nonDeductible, setNonDeductible] = useState<string>('50000');
  const [capitalAllowance, setCapitalAllowance] = useState<string>('70000');
  const [taxResult, setTaxResult] = useState<{ taxable: number; tax: number } | null>(null);

  // Financial Consolidation Toggle State
  const [consolidationView, setConsolidationView] = useState<'individual' | 'adjustments' | 'consolidated'>('individual');

  const projects = [
    {
      id: 'internal-control',
      title: 'Internal Control Assessment Case Study',
      category: 'Audit & Advisory',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBiCInww05mh-DO0LfK7RSt_Xf5F6vunFyIgqvZOkpz_zltlu5vvlEXLxD1Y2dt17uVoHxsSR2XZSMc4LvtBLGWjRNBYJrrDCkv21tOHR0b9Jro280SwtXx693DrgGSrvrF_W4a_zocXxR1MNbCyokereUXW7Zgy668-XCQPUBMfLq2Y5v0z4mZsm8RRhc01t2kaGcHUefYeNL3eElWkdDgVAXIsmNONwf_-izJ3zHMHzpVB5JdJFxMcQ',
      shortDesc: 'A systematic audit review evaluating operational risks, segregation of duties, and corporate policy compliance for a retail group.',
      longDesc: 'This project simulates a comprehensive review of operational controls within a retail department group with annual revenues exceeding RM12M. It involves examining current purchase approval routes, tracking inventory receipts against invoice schedules, and assessing segregation of cash management duties.',
      outcomes: [
        'Discovered 3 critical exposure vectors related to unauthorized inventory adjustments.',
        'Proposed a dual-signature approval flowchart for capital expenditures over RM15,000.',
        'Estimated risk reduction of 40% in inventory shrinkage losses post-implementation.',
      ],
      complianceRate: '95% Compliance Achieved',
    },
    {
      id: 'consolidation',
      title: 'Consolidated Financial Statement Preparation',
      category: 'Financial Reporting',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQiOn8E5NtIOwwdiE5TGxzu7NfdD-FDnJ7medgmAR17S2fEBbF3a7JwIOTXAshPXB0lM97Ff-whab5iXMBKkRbovtA2Fp_ryrJLDTxSrJcNUOAvKC1GL0LxIcsYnBxGMgakc3kkcPF2hN21IMJN9JwmoMuqY94_9cZbltil-ufd1xuSufvI1XgKnSNeWQnVDu5lAphjZ9qLgzpn_GMtMLTcHuklPYq5u39_zMxJ0Y5WnoKPynUMkBDaA',
      shortDesc: 'End-to-end parent-subsidiary ledger consolidation preparing complex balance sheet eliminations under MFRS 10 guidelines.',
      longDesc: 'Executed a complete consolidation worksheet representing Alpha Bhd (Parent) and its 80% owned subsidiary Beta Sdn Bhd. The project required reconciling intra-group inventory sales, accounting for unrealized inventory markup profits, and assigning correct Non-controlling Interest (NCI) shares in the group reserves.',
      outcomes: [
        'Eliminated RM120,000 in intercompany sales and RM15,000 unrealized downstream profit.',
        'Calculated correct Goodwill on Acquisition amounting to RM45,000 with appropriate NCI allocation.',
        'Created high-fidelity Statement of Financial Position and Statement of Comprehensive Income.',
      ],
      complianceRate: '100% MFRS Aligned',
    },
    {
      id: 'taxation',
      title: 'Corporate Tax Computation & Planning for SME',
      category: 'Tax Advisory',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3gYPk1JQEZpkGSglnrhFnQBHhih0x1Zx50fqQ416VoqBUmK-8IWzWCK3k1fhDBRxhxERl6rjidF9qpnoaLO1iuYm9OAygyxXQAs6w2xut5oAx2AuIRmy_2snm826lfv_kl9QP27OjGKO8ZN3s82NpDXFPupJR49tPAcZ9eyOoOEuP3Lbeg8ybHSzSqg7qOifoPETFyjZGGc3kiX98b7a9K0OcJ9eb120ytXdySdKFCYCuC4yK6yumNg',
      shortDesc: 'Meticulous corporate tax adjustments translating raw book profit into chargeable income compliant with IRB statutory guides.',
      longDesc: 'Conducted tax adjustment computations for a local logistics SME. Work included analyzing entertainment expenses to apply the correct 50% non-deductible restriction, assessing plant and machinery asset registers to compute Capital Allowance claims, and calculating final Corporate Income Tax Liability.',
      outcomes: [
        'Correctly identified RM35,000 of non-deductible corporate expenses requiring tax add-backs.',
        'Optimized capital allowance claims on new fleet vehicles, reducing taxable income by RM65,000.',
        'Determined correct deferred tax liability adjustment under MFRS 112.',
      ],
      complianceRate: 'IRB Regulations Compliant',
    },
  ];

  const handleCalculateTax = () => {
    const profit = parseFloat(accountingProfit) || 0;
    const addBacks = parseFloat(nonDeductible) || 0;
    const allowance = parseFloat(capitalAllowance) || 0;

    const taxableIncome = Math.max(0, profit + addBacks - allowance);

    // Malaysia SME Corporate Tax Rate: 
    // 15% on first 150,000, 17% on next 450,000 (total 600,000 limit), then 24% on remaining balance
    let tax = 0;
    if (taxableIncome <= 150000) {
      tax = taxableIncome * 0.15;
    } else if (taxableIncome <= 600000) {
      tax = (150000 * 0.15) + ((taxableIncome - 150000) * 0.17);
    } else {
      tax = (150000 * 0.15) + (450000 * 0.17) + ((taxableIncome - 600000) * 0.24);
    }

    setTaxResult({ taxable: taxableIncome, tax });
  };

  // Internal Audit Risk Index Calculation
  const activeControlsCount = [comp1, comp2, comp3, comp4].filter(Boolean).length;
  const riskIndex = 100 - (activeControlsCount * 25);
  const riskLabel = riskIndex > 75 ? 'HIGH RISK' : riskIndex > 25 ? 'MODERATE RISK' : 'SECURE & ROBUST';

  return (
    <div className="space-y-16 py-8">
      {/* Header section */}
      <section className="text-center max-w-3xl mx-auto px-6">
        <span className="font-sans text-xs font-bold text-[#755b00] tracking-widest uppercase mb-3 block">
          Portfolio Gallery
        </span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#022448] mb-4">
          Professional Accounting &amp; Advisory Projects
        </h1>
        <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
          Explore interactive case studies detailing real-world accounting challenges, MFRS-aligned reporting, audit procedures, and tax computations.
        </p>
      </section>

      {/* Bento Grid Layout */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Main large card: Internal Control Assessment */}
        <motion.div 
          onClick={() => setSelectedProjectId('internal-control')}
          className="md:col-span-8 bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:border-blue-100 transition-all cursor-pointer group relative flex flex-col justify-between"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <div className="aspect-video w-full bg-gray-50 relative overflow-hidden border-b border-gray-100">
              <img 
                src={projects[0].image} 
                alt={projects[0].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
              />
              <span className="absolute top-4 left-4 px-3 py-1 bg-white/95 text-[#022448] text-xs font-bold rounded-full shadow-xs uppercase tracking-wider">
                Featured Case Study
              </span>
            </div>
            <div className="p-8 space-y-4">
              <span className="text-[10px] font-bold text-[#C9A227] uppercase tracking-wider">
                {projects[0].category}
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#022448] group-hover:text-[#755b00] transition-colors">
                {projects[0].title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                {projects[0].shortDesc}
              </p>
            </div>
          </div>
          <div className="p-8 pt-0 flex justify-between items-center border-t border-gray-50 mt-4 bg-gray-50/50">
            <span className="text-xs font-semibold text-[#755b00]">
              {projects[0].complianceRate}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#022448] group-hover:translate-x-1 transition-transform">
              Explore Case &amp; Simulator
              <ChevronRight className="w-4 h-4" />
            </span>
          </div>
        </motion.div>

        {/* Supporting static card or metric badge */}
        <div className="md:col-span-4 bg-gradient-to-br from-[#022448] to-[#1e3a5f] text-white p-8 rounded-2xl flex flex-col justify-between shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-12 -mt-12 blur-md" />
          
          <div className="space-y-4">
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-[#ffe08e]">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="font-display text-xl font-bold text-white leading-tight">
              Aesthetic &amp; Standardized Reporting Framework
            </h3>
            <p className="text-xs text-blue-100 leading-relaxed">
              Every deliverable and ledger adjustment is constructed utilizing rigorous corporate governance models and standardized disclosure sheets conforming to MASB and IFRS regulations.
            </p>
          </div>

          <div className="pt-6 border-t border-white/15 space-y-3">
            <div className="flex items-center justify-between text-xs text-blue-100">
              <span>Standard Compliance Rate</span>
              <span className="font-bold text-[#ffe08e]">100%</span>
            </div>
            <div className="flex items-center justify-between text-xs text-blue-100">
              <span>MFRS Alignment</span>
              <span className="font-bold text-[#ffe08e]">A-Grade Verified</span>
            </div>
          </div>
        </div>

        {/* Grid item 2: Financial Consolidation */}
        <motion.div 
          onClick={() => setSelectedProjectId('consolidation')}
          className="md:col-span-6 bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:border-blue-100 transition-all cursor-pointer group flex flex-col justify-between"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div>
            <div className="aspect-video w-full bg-gray-50 relative overflow-hidden border-b border-gray-100">
              <img 
                src={projects[1].image} 
                alt={projects[1].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
              />
            </div>
            <div className="p-8 space-y-3">
              <span className="text-[10px] font-bold text-[#C9A227] uppercase tracking-wider">
                {projects[1].category}
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#022448] group-hover:text-[#755b00] transition-colors leading-tight">
                {projects[1].title}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                {projects[1].shortDesc}
              </p>
            </div>
          </div>
          <div className="p-8 pt-0 flex justify-between items-center border-t border-gray-50 mt-4 bg-gray-50/50">
            <span className="text-xs font-semibold text-[#755b00]">
              {projects[1].complianceRate}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#022448] group-hover:translate-x-1 transition-transform">
              View Consolidation Worksheet
              <ChevronRight className="w-4 h-4" />
            </span>
          </div>
        </motion.div>

        {/* Grid item 3: Tax Computation */}
        <motion.div 
          onClick={() => setSelectedProjectId('taxation')}
          className="md:col-span-6 bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:border-blue-100 transition-all cursor-pointer group flex flex-col justify-between"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div>
            <div className="aspect-video w-full bg-gray-50 relative overflow-hidden border-b border-gray-100">
              <img 
                src={projects[2].image} 
                alt={projects[2].title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
              />
            </div>
            <div className="p-8 space-y-3">
              <span className="text-[10px] font-bold text-[#C9A227] uppercase tracking-wider">
                {projects[2].category}
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#022448] group-hover:text-[#755b00] transition-colors leading-tight">
                {projects[2].title}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                {projects[2].shortDesc}
              </p>
            </div>
          </div>
          <div className="p-8 pt-0 flex justify-between items-center border-t border-gray-50 mt-4 bg-gray-50/50">
            <span className="text-xs font-semibold text-[#755b00]">
              {projects[2].complianceRate}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#022448] group-hover:translate-x-1 transition-transform">
              Run Tax Calculator
              <ChevronRight className="w-4 h-4" />
            </span>
          </div>
        </motion.div>

      </section>

      {/* CTA Bottom Call to Action Card */}
      <section className="max-w-7xl mx-auto px-6 py-4">
        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="max-w-xl text-center md:text-left space-y-2">
            <h3 className="font-display text-lg font-bold text-[#022448]">
              Let's Discuss Your Financial Reporting Needs
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              I can help set up structured chart of accounts, run audit preparation files, prepare consolidated accounts, or assist in statutory tax submissions.
            </p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setActiveTab('resume')}
              className="bg-[#022448] hover:bg-[#1e3a5f] text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-all hover:shadow-md cursor-pointer"
            >
              Download Portfolio (PDF)
            </button>
            <button 
              onClick={() => setActiveTab('contact')}
              className="border border-gray-200 hover:bg-white text-gray-700 px-5 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
            >
              Schedule a Meeting
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Project Modal Overlays */}
      <AnimatePresence>
        {selectedProjectId && (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div 
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
                <div>
                  <span className="text-[10px] font-bold text-[#C9A227] tracking-wider uppercase">
                    {projects.find(p => p.id === selectedProjectId)?.category}
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#022448]">
                    {projects.find(p => p.id === selectedProjectId)?.title}
                  </h3>
                </div>
                <button 
                  onClick={() => setSelectedProjectId(null)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-all cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-8">
                
                {/* Project Image Banner */}
                <div className="rounded-xl overflow-hidden aspect-video bg-gray-50 border border-gray-100">
                  <img 
                    src={projects.find(p => p.id === selectedProjectId)?.image} 
                    alt="Case Banner" 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Left/Right layout for project descriptions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  
                  {/* Left Column Description */}
                  <div className="md:col-span-2 space-y-6">
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Project Overview</h4>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {projects.find(p => p.id === selectedProjectId)?.longDesc}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Core Outcomes &amp; Deliverables</h4>
                      <ul className="space-y-3">
                        {projects.find(p => p.id === selectedProjectId)?.outcomes.map((outcome, oidx) => (
                          <li key={oidx} className="flex gap-3 items-start text-xs sm:text-sm text-gray-600">
                            <CheckCircle className="w-5 h-5 text-[#C9A227] flex-shrink-0" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right Column Interactive Simulator Widget */}
                  <div className="md:col-span-1 bg-gray-50 border border-gray-100 p-5 rounded-xl flex flex-col justify-between h-full">
                    
                    {/* Simulator 1: Internal Control Segregation Check */}
                    {selectedProjectId === 'internal-control' && (
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <Calculator className="w-4.5 h-4.5 text-[#022448]" />
                          <h4 className="text-xs font-bold text-[#022448] uppercase tracking-wider">Control Audit Check</h4>
                        </div>
                        <p className="text-[11px] text-gray-400 leading-relaxed">
                          Check off the internal controls active in your mock business structure to calculate the current risk index:
                        </p>
                        
                        <div className="space-y-2.5">
                          {[
                            { state: comp1, setter: setComp1, label: 'Segregation of Duties' },
                            { state: comp2, setter: setComp2, label: 'Periodic Stock Counts' },
                            { state: comp3, setter: setComp3, label: 'Authorisation Limits' },
                            { state: comp4, setter: setComp4, label: 'Dual Authentication' },
                          ].map((item, iidx) => (
                            <label key={iidx} className="flex items-center gap-2.5 cursor-pointer">
                              <input 
                                type="checkbox" 
                                checked={item.state} 
                                onChange={(e) => item.setter(e.target.checked)}
                                className="w-4 h-4 rounded border-gray-300 text-[#022448] focus:ring-[#022448]"
                              />
                              <span className="text-[11px] font-semibold text-gray-600">{item.label}</span>
                            </label>
                          ))}
                        </div>

                        <div className="pt-4 border-t border-gray-200 text-center">
                          <span className="text-[10px] text-gray-400 font-bold block mb-1">VULNERABILITY LEVEL</span>
                          <span className={`text-sm font-extrabold ${riskIndex > 50 ? 'text-red-600' : 'text-green-600'}`}>
                            {riskIndex}% – {riskLabel}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Simulator 2: Consolidated accounts toggle sheet */}
                    {selectedProjectId === 'consolidation' && (
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4.5 h-4.5 text-[#022448]" />
                          <h4 className="text-xs font-bold text-[#022448] uppercase tracking-wider">Consolidation sheet</h4>
                        </div>
                        
                        <div className="flex gap-1.5 p-1 bg-gray-200/60 rounded-lg">
                          {[
                            { view: 'individual', label: 'Raw Book' },
                            { view: 'adjustments', label: 'Elims' },
                            { view: 'consolidated', label: 'Consol' },
                          ].map((tab) => (
                            <button
                              key={tab.view}
                              onClick={() => setConsolidationView(tab.view as any)}
                              className={`flex-1 text-[10px] py-1 font-bold rounded cursor-pointer ${
                                consolidationView === tab.view 
                                  ? 'bg-white text-[#022448] shadow-xs' 
                                  : 'text-gray-500 hover:text-[#022448]'
                              }`}
                            >
                              {tab.label}
                            </button>
                          ))}
                        </div>

                        <div className="space-y-2 text-left border border-gray-200 bg-white p-3 rounded-lg text-[10px] font-mono">
                          {consolidationView === 'individual' && (
                            <>
                              <div className="flex justify-between border-b border-gray-100 pb-1 font-bold">
                                <span>Alpha Bhd (Parent)</span>
                                <span>Beta Sdn (Sub)</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Equity: RM1,000,000</span>
                                <span>Equity: RM200,000</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Investments: RM160,000</span>
                                <span>Investments: RM0</span>
                              </div>
                            </>
                          )}
                          {consolidationView === 'adjustments' && (
                            <>
                              <div className="flex justify-between border-b border-gray-100 pb-1 font-bold">
                                <span>Debit Entry</span>
                                <span>Credit Entry</span>
                              </div>
                              <div className="flex justify-between text-blue-600">
                                <span>Dr Subsidiary Equity RM200k</span>
                                <span>Cr Parent Investment RM160k</span>
                              </div>
                              <div className="flex justify-between text-blue-600">
                                <span>Dr Goodwill RM45k</span>
                                <span>Cr Non-Controlling Int RM85k</span>
                              </div>
                            </>
                          )}
                          {consolidationView === 'consolidated' && (
                            <>
                              <div className="flex justify-between border-b border-gray-100 pb-1 font-bold">
                                <span>Consolidated Balance Sheet</span>
                                <span>Totals</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Goodwill on Acquisition</span>
                                <span className="font-bold">RM45,000</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Non-Controlling Interests</span>
                                <span className="font-bold">RM85,000</span>
                              </div>
                            </>
                          )}
                        </div>

                        <div className="flex items-start gap-1 bg-blue-50 p-2.5 rounded text-[10px] text-blue-700 leading-normal">
                          <Info className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
                          <span>MFRS 10 standardizes elimination of parent investments against equity of subsidaries on acquisition date.</span>
                        </div>
                      </div>
                    )}

                    {/* Simulator 3: Tax Adjustments Calculator */}
                    {selectedProjectId === 'taxation' && (
                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <Calculator className="w-4.5 h-4.5 text-[#022448]" />
                          <h4 className="text-xs font-bold text-[#022448] uppercase tracking-wider">Tax Estimator</h4>
                        </div>
                        
                        <div className="space-y-2.5">
                          <div>
                            <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Accounting Profit (RM)</label>
                            <input 
                              type="number" 
                              value={accountingProfit} 
                              onChange={(e) => setAccountingProfit(e.target.value)}
                              className="w-full text-xs p-2 border border-gray-200 rounded focus:ring-1 focus:ring-[#022448] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Non-Deductibles Addbacks (RM)</label>
                            <input 
                              type="number" 
                              value={nonDeductible} 
                              onChange={(e) => setNonDeductible(e.target.value)}
                              className="w-full text-xs p-2 border border-gray-200 rounded focus:ring-1 focus:ring-[#022448] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Capital Allowance Claims (RM)</label>
                            <input 
                              type="number" 
                              value={capitalAllowance} 
                              onChange={(e) => setCapitalAllowance(e.target.value)}
                              className="w-full text-xs p-2 border border-gray-200 rounded focus:ring-1 focus:ring-[#022448] focus:outline-none"
                            />
                          </div>
                          
                          <button
                            onClick={handleCalculateTax}
                            className="w-full bg-[#022448] text-white py-2 rounded text-xs font-bold hover:bg-[#1e3a5f] transition-all cursor-pointer"
                          >
                            Calculate Tax Liabilities
                          </button>
                        </div>

                        {taxResult && (
                          <div className="pt-3 border-t border-gray-200 space-y-1.5 text-center bg-white p-2.5 rounded border border-gray-100">
                            <div>
                              <span className="text-[10px] text-gray-400 block font-bold">CHARGEABLE TAXABLE INCOME</span>
                              <span className="text-xs font-bold text-[#022448]">RM {taxResult.taxable.toLocaleString()}</span>
                            </div>
                            <div className="h-px bg-gray-100" />
                            <div>
                              <span className="text-[10px] text-gray-400 block font-bold">ESTIMATED TAX PAYABLE</span>
                              <span className="text-sm font-extrabold text-[#755b00]">RM {taxResult.tax.toLocaleString()}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                  </div>

                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
