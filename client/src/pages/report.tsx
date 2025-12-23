import { mockReport } from "@/lib/mock-data";
import { Shield, ShieldAlert, AlertTriangle, Check, FileText, Download, ChevronRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Report() {
  const { 
    policyHolder, 
    policyName, 
    verdict, 
    verdictLabel, 
    why, 
    whatYouAreCoveredFor, 
    whereItCanHurt, 
    scenarios,
    policySummary,
    waitingPeriods,
    gaps,
    clauseExplanations,
    summary,
    recommendations
  } = mockReport;

  const isSufficient = verdict.toLowerCase().includes("sufficient") && !verdict.toLowerCase().includes("gap");
  
  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-20 font-sans text-[#2B2B2B]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-heading font-bold text-lg text-[#1A3A52] flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Ensured
          </Link>
          <div className="flex items-center gap-4">
             <div className="hidden md:block text-sm text-gray-500">
                Analysis for <span className="font-semibold text-[#1A3A52]">{policyHolder}</span>
             </div>
             <Button variant="outline" size="sm" className="gap-2">
                <Download className="w-4 h-4" /> Export PDF
             </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
        
        {/* PAGE 1: ASSESSMENT */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-8 md:p-10">
            <div className="mb-6">
                <h1 className="font-heading text-2xl md:text-3xl font-bold text-[#1A3A52] mb-1">
                    Coverage Sufficiency Assessment
                </h1>
                <p className="text-gray-500 text-sm">Policy: {policyName}</p>
            </div>

            {/* Verdict Box */}
            <div className="bg-[#1A3A52] text-white p-8 rounded-lg mb-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Shield className="w-32 h-32" />
                </div>
                <div className="relative z-10">
                    <div className="font-mono text-xs uppercase tracking-wider opacity-70 mb-2">Verdict</div>
                    <div className="font-heading text-3xl md:text-4xl font-bold mb-2 flex items-center gap-3">
                        {verdict}
                    </div>
                    <p className="opacity-80 text-sm font-medium">{verdictLabel}</p>
                    
                    <div className="mt-6 pt-6 border-t border-white/20">
                        <p className="text-lg leading-relaxed text-white/90 font-light">
                            {why}
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
                {/* What You're Covered For */}
                <div>
                    <h3 className="font-heading text-lg font-bold text-[#1A3A52] mb-4 flex items-center gap-2">
                        <Check className="w-5 h-5 text-[#3CBBA0]" />
                        What You’re Covered For
                    </h3>
                    <ul className="space-y-3">
                        {whatYouAreCoveredFor.map((item, i) => (
                            <li key={i} className="flex gap-3 text-sm leading-relaxed text-gray-600">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#3CBBA0] mt-2 shrink-0"></span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Where It Can Hurt */}
                <div>
                    <h3 className="font-heading text-lg font-bold text-[#1A3A52] mb-4 flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-[#E07856]" />
                        Where It Can Hurt
                    </h3>
                    <ul className="space-y-3">
                        {whereItCanHurt.map((item, i) => (
                            <li key={i} className="flex gap-3 text-sm leading-relaxed text-gray-600">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#E07856] mt-2 shrink-0"></span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="mt-12">
                <h3 className="font-heading text-lg font-bold text-[#1A3A52] mb-6 border-b border-gray-100 pb-2">
                    Medical Cost Scenarios (Mumbai)
                </h3>
                <div className="grid gap-4">
                    {scenarios.map((scenario, i) => (
                        <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <div className="mb-2 md:mb-0">
                                <div className="font-medium text-[#1A3A52]">{scenario.condition}</div>
                                <div className="text-xs text-gray-500 font-mono mt-1">Est. Cost: {scenario.cost}</div>
                            </div>
                            <div className="flex items-center gap-8">
                                <div className="text-right">
                                    <div className={`text-sm font-bold ${scenario.status === 'good' ? 'text-[#3CBBA0]' : 'text-[#E07856]'}`}>
                                        {scenario.coverage}
                                    </div>
                                    <div className="text-xs text-gray-500 mt-0.5">
                                        Out of pocket: {scenario.outOfPocket}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            
            <p className="mt-8 text-xs text-gray-400 italic text-center">
                The sections below explain how this assessment was derived.
            </p>
          </div>
        </section>

        {/* PAGE 2: DEEP DIVE */}
        <section className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 md:p-10">
            <h2 className="font-heading text-xl font-bold text-[#1A3A52] mb-8">
                Detailed Policy Analysis
            </h2>

            <div className="grid md:grid-cols-2 gap-10 mb-10">
                <div>
                    <h4 className="font-bold text-sm text-gray-900 mb-4 uppercase tracking-wider">Policy Facts</h4>
                    <dl className="space-y-3">
                        {policySummary.map((fact, i) => (
                            <div key={i} className="flex justify-between border-b border-gray-100 pb-2 last:border-0">
                                <dt className="text-sm text-gray-500">{fact.label}</dt>
                                <dd className="text-sm font-medium text-[#1A3A52]">{fact.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
                <div>
                    <h4 className="font-bold text-sm text-gray-900 mb-4 uppercase tracking-wider">Active Waiting Periods</h4>
                    {waitingPeriods.length > 0 ? (
                        <div className="bg-orange-50 border border-orange-100 rounded-lg p-4">
                            <ul className="space-y-3">
                                {waitingPeriods.map((wp, i) => (
                                    <li key={i} className="flex justify-between items-center text-sm">
                                        <span className="text-gray-700">{wp.condition}</span>
                                        <span className="font-mono text-xs font-bold text-[#E07856] bg-white px-2 py-1 rounded border border-[#E07856]/20">{wp.period}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500 italic">No active waiting periods identified.</p>
                    )}
                </div>
            </div>

            <div className="space-y-8">
                <div>
                    <h4 className="font-bold text-sm text-[#E07856] mb-4 uppercase tracking-wider flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" /> Serious Gaps
                    </h4>
                    <div className="grid gap-4">
                        {gaps.serious.map((gap, i) => (
                            <div key={i} className="bg-white border border-[#E07856]/30 rounded-lg p-5 shadow-sm border-l-4 border-l-[#E07856]">
                                <div className="font-bold text-[#1A3A52] mb-1">{gap.title}</div>
                                <div className="text-sm text-gray-600 leading-relaxed">{gap.description}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {gaps.minor.length > 0 && (
                    <div>
                        <h4 className="font-bold text-sm text-gray-500 mb-4 uppercase tracking-wider">
                            Other Limitations
                        </h4>
                        <div className="grid gap-4 md:grid-cols-2">
                            {gaps.minor.map((gap, i) => (
                                <div key={i} className="bg-gray-50 rounded-lg p-5 border border-gray-100">
                                    <div className="font-medium text-[#1A3A52] mb-1 text-sm">{gap.title}</div>
                                    <div className="text-xs text-gray-500 leading-relaxed">{gap.description}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
            
            <div className="mt-10 pt-10 border-t border-gray-100">
                <h4 className="font-bold text-sm text-gray-900 mb-4 uppercase tracking-wider">Clause Explanations</h4>
                <div className="grid gap-4">
                    {clauseExplanations.map((clause, i) => (
                        <div key={i}>
                             <span className="font-medium text-[#4A9B9E] text-sm">{clause.title}:</span> <span className="text-sm text-gray-600">{clause.text}</span>
                        </div>
                    ))}
                </div>
            </div>
            
            <div className="mt-10 bg-[#1A3A52]/5 p-6 rounded-lg text-sm text-[#1A3A52] italic text-center">
                "{summary}"
            </div>
        </section>

        {/* RECOMMENDATIONS */}
        <section className="bg-[#1A3A52] rounded-xl shadow-lg text-white p-8 md:p-10">
            <h2 className="font-heading text-xl font-bold mb-8 flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-[#4A9B9E]" />
                Advisory Recommendations
            </h2>
            
            <div className="grid gap-6">
                {recommendations.map((rec, i) => (
                    <div key={i} className="bg-white/5 border border-white/10 rounded-lg p-6 hover:bg-white/10 transition-colors">
                        <div className="flex items-start gap-4">
                            <div className="w-8 h-8 rounded-full bg-[#4A9B9E] flex items-center justify-center shrink-0 font-bold text-[#1A3A52] text-sm">
                                {i + 1}
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-2">{rec.title}</h3>
                                <p className="text-white/80 text-sm leading-relaxed">
                                    {rec.description}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            <p className="mt-8 text-center text-xs text-white/40">
                Ensured is an advisory tool, not an insurance broker. We do not sell policies or receive commissions.
            </p>
        </section>

      </main>
    </div>
  );
}
