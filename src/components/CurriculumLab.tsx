import { useMemo, useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { LAB_DATASET, LAB_SCENARIOS } from '../data/trainingData';

const REGIONS = ['All regions', 'London & South East', 'North West', 'Midlands', 'Scotland'];
const QUARTERS = ['All', 'Q1', 'Q2', 'Q3'] as const;

export default function CurriculumLab() {
  const [selectedScenarioId, setSelectedScenarioId] = useState(LAB_SCENARIOS[0].id);
  const [selectedRegion, setSelectedRegion] = useState('All regions');
  const [selectedQuarter, setSelectedQuarter] = useState<(typeof QUARTERS)[number]>('All');
  const [copied, setCopied] = useState(false);

  const scenario = LAB_SCENARIOS.find((s) => s.id === selectedScenarioId) ?? LAB_SCENARIOS[0];

  const filteredRows = useMemo(() => {
    return LAB_DATASET.filter((row) => {
      const regionMatch = selectedRegion === 'All regions' || row.region === selectedRegion;
      const quarterMatch = selectedQuarter === 'All' || row.quarter === selectedQuarter;
      return regionMatch && quarterMatch;
    });
  }, [selectedRegion, selectedQuarter]);

  const totals = useMemo(() => {
    const revenue = filteredRows.reduce((acc, r) => acc + r.revenueGbp, 0);
    const prior = filteredRows.reduce((acc, r) => acc + r.priorYearGbp, 0);
    const grossProfit = filteredRows.reduce((acc, r) => acc + (r.revenueGbp * r.marginPct) / 100, 0);
    const accounts = filteredRows.reduce((acc, r) => acc + r.accounts, 0);
    const yoyPct = prior > 0 ? ((revenue - prior) / prior) * 100 : 0;
    const weightedMargin = revenue > 0 ? (grossProfit / revenue) * 100 : 0;
    return { revenue, prior, accounts, yoyPct, weightedMargin };
  }, [filteredRows]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(scenario.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="curriculum" className="bg-[#060D1A] border-y border-slate-800/90 py-20 lg:py-24">
      <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16">
        <div className="w-full mb-12">
          <p className="text-xs font-medium text-cyan-400 mb-3">Inside the workshop</p>
          <h2 className="font-display font-extrabold tracking-[-0.03em] text-white leading-[1.08] text-[clamp(1.65rem,3.3vw,3.9rem)] lg:whitespace-nowrap w-full">
            Every concept is taught on real reporting problems
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-slate-300 w-full">
            Inspect four sample patterns delegates build live during our SQL and Power BI courses. Filter the sample UK commercial dataset to see how each query and measure behaves.
          </p>
        </div>

        {/* Scenario switcher */}
        <div
          role="tablist"
          aria-label="Curriculum code examples"
          className="flex flex-wrap gap-1.5 p-1 bg-[#0B1528] border border-slate-800/90 rounded-lg w-fit mb-8"
        >
          {LAB_SCENARIOS.map((item) => {
            const active = item.id === scenario.id;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedScenarioId(item.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-cyan-400 text-[#060D1A] shadow-sm font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Code panel */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#0B1528] rounded-xl overflow-hidden border border-slate-800/90">
            <div>
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800/90 bg-[#0F1D36]/55">
                <span className="font-mono text-xs text-cyan-300">{scenario.codeTitle}</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors px-2 py-1 rounded hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-5 sm:p-6 overflow-x-auto font-mono text-[13px] leading-relaxed text-slate-200">
                <code>{scenario.code}</code>
              </pre>
            </div>
            <div className="px-5 sm:px-6 py-4 bg-[#0F1D36]/75 border-t border-slate-800/90">
              <p className="text-sm text-slate-200 leading-relaxed">{scenario.keyTakeaway}</p>
              <p className="text-xs text-cyan-400 mt-2">{scenario.formulaNote}</p>
            </div>
          </div>

          {/* Live filtered output table */}
          <div className="lg:col-span-6 flex flex-col border border-slate-800/90 rounded-xl bg-[#0B1528] p-5 sm:p-6">
            <div className="mb-5">
              <p className="text-xs font-medium text-slate-400 mb-1">Business question</p>
              <p className="font-display text-base font-semibold text-white">
                {scenario.businessQuestion}
              </p>
            </div>

            {/* Interactive filters */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-800/90">
              <label className="sr-only" htmlFor="lab-region-filter">Filter by region</label>
              <select
                id="lab-region-filter"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="text-sm text-slate-100 bg-[#0F1D36] border border-slate-700/90 rounded-lg px-3 py-2 min-w-[190px] cursor-pointer"
              >
                {REGIONS.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-1 p-1 bg-[#0F1D36] border border-slate-800/90 rounded-lg" role="group" aria-label="Filter by quarter">
                {QUARTERS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setSelectedQuarter(q)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedQuarter === q
                        ? 'bg-cyan-400 text-[#060D1A] font-semibold shadow-sm'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Recalculated summary row */}
            <div className="grid grid-cols-3 gap-4 py-5 border-b border-slate-800/90">
              <div>
                <p className="text-xs text-slate-400">Filtered revenue</p>
                <p className="font-mono text-lg font-semibold text-white tabular-nums mt-0.5">
                  £{Math.round(totals.revenue / 1000).toLocaleString('en-GB')}k
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">YoY growth</p>
                <p className="font-mono text-lg font-semibold text-cyan-400 tabular-nums mt-0.5">
                  +{totals.yoyPct.toFixed(1)}%
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Weighted margin</p>
                <p className="font-mono text-lg font-semibold text-white tabular-nums mt-0.5">
                  {totals.weightedMargin.toFixed(1)}%
                </p>
              </div>
            </div>

            {/* Compact result table */}
            <div className="overflow-x-auto mt-4 flex-1">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800/90 text-xs font-medium text-slate-400">
                    <th className="py-2 pr-3 font-medium">Region</th>
                    <th className="py-2 px-2 font-medium">Qtr</th>
                    <th className="py-2 px-2 font-medium text-right">Revenue</th>
                    <th className="py-2 px-2 font-medium text-right">YoY</th>
                    <th className="py-2 pl-2 font-medium text-right">Margin</th>
                  </tr>
                </thead>
                <tbody className="text-sm text-slate-300 divide-y divide-slate-800/70">
                  {filteredRows.slice(0, 6).map((row) => {
                    const yoy = ((row.revenueGbp - row.priorYearGbp) / row.priorYearGbp) * 100;
                    return (
                      <tr key={`${row.region}-${row.quarter}`}>
                        <td className="py-2.5 pr-3 text-white whitespace-nowrap">{row.region}</td>
                        <td className="py-2.5 px-2 font-mono text-xs text-slate-400 tabular-nums">{row.quarter}</td>
                        <td className="py-2.5 px-2 font-mono text-right tabular-nums whitespace-nowrap">
                          £{row.revenueGbp.toLocaleString('en-GB')}
                        </td>
                        <td className="py-2.5 px-2 font-mono text-right tabular-nums text-cyan-400 whitespace-nowrap">
                          +{yoy.toFixed(1)}%
                        </td>
                        <td className="py-2.5 pl-2 font-mono text-right tabular-nums whitespace-nowrap">
                          {row.marginPct.toFixed(1)}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {filteredRows.length > 6 && (
                <p className="text-xs text-slate-400 mt-3">
                  Showing 6 of {filteredRows.length} rows. Summary totals above reflect all {filteredRows.length} matching records.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
