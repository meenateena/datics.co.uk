import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  ReferenceLine,
} from 'recharts';
import { BarChart3, Filter, Layers, TrendingUp, Wallet, Activity } from 'lucide-react';

type DashboardId = 'sales' | 'finance' | 'operations';

interface SlicerOption {
  label: string;
  multiplier: number;
  deltaAdj: number;
}

const SALES_REGIONS: Record<string, SlicerOption> = {
  'All Regions': { label: 'All Regions', multiplier: 1, deltaAdj: 0 },
  'London & SE': { label: 'London & SE', multiplier: 0.42, deltaAdj: 2.8 },
  'North West': { label: 'North West', multiplier: 0.24, deltaAdj: -1.1 },
  Midlands: { label: 'Midlands', multiplier: 0.19, deltaAdj: 0.9 },
  Scotland: { label: 'Scotland', multiplier: 0.15, deltaAdj: 1.6 },
};

const SALES_MONTHLY_BASE = [
  { month: 'Jan', revenue: 312, target: 295, deals: 41 },
  { month: 'Feb', revenue: 348, target: 320, deals: 46 },
  { month: 'Mar', revenue: 405, target: 370, deals: 54 },
  { month: 'Apr', revenue: 368, target: 360, deals: 48 },
  { month: 'May', revenue: 422, target: 390, deals: 57 },
  { month: 'Jun', revenue: 464, target: 420, deals: 63 },
  { month: 'Jul', revenue: 441, target: 430, deals: 58 },
  { month: 'Aug', revenue: 478, target: 445, deals: 64 },
  { month: 'Sep', revenue: 515, target: 480, deals: 70 },
  { month: 'Oct', revenue: 496, target: 485, deals: 66 },
  { month: 'Nov', revenue: 548, target: 510, deals: 74 },
  { month: 'Dec', revenue: 592, target: 540, deals: 81 },
];

const SALES_BY_PRODUCT = [
  { name: 'Enterprise SaaS', value: 2140 },
  { name: 'Analytics Suites', value: 1480 },
  { name: 'Managed Services', value: 1090 },
  { name: 'Advisory Retainers', value: 679 },
];

const SALES_CHANNELS = [
  { name: 'Direct Sales', value: 48, color: '#38BDF8' },
  { name: 'Partner Channel', value: 29, color: '#FBBF24' },
  { name: 'Inbound Web', value: 16, color: '#C084FC' },
  { name: 'Renewals', value: 7, color: '#FB923C' },
];

const FINANCE_DEPTS: Record<string, SlicerOption> = {
  'All Departments': { label: 'All Departments', multiplier: 1, deltaAdj: 0 },
  Commercial: { label: 'Commercial', multiplier: 0.44, deltaAdj: 1.9 },
  Operations: { label: 'Operations', multiplier: 0.28, deltaAdj: -0.7 },
  Technology: { label: 'Technology', multiplier: 0.18, deltaAdj: 1.2 },
  'Corporate HQ': { label: 'Corporate HQ', multiplier: 0.1, deltaAdj: -0.4 },
};

const FINANCE_MONTHLY_BASE = [
  { month: 'Jan', revenue: 620, cost: 438, variance: 18 },
  { month: 'Feb', revenue: 648, cost: 446, variance: 24 },
  { month: 'Mar', revenue: 712, cost: 482, variance: 36 },
  { month: 'Apr', revenue: 685, cost: 478, variance: -11 },
  { month: 'May', revenue: 734, cost: 492, variance: 29 },
  { month: 'Jun', revenue: 778, cost: 515, variance: 41 },
  { month: 'Jul', revenue: 752, cost: 508, variance: -6 },
  { month: 'Aug', revenue: 794, cost: 524, variance: 33 },
  { month: 'Sep', revenue: 836, cost: 540, variance: 47 },
  { month: 'Oct', revenue: 818, cost: 546, variance: -8 },
  { month: 'Nov', revenue: 868, cost: 562, variance: 52 },
  { month: 'Dec', revenue: 912, cost: 584, variance: 61 },
];

const FINANCE_EXPENSE_SPLIT = [
  { name: 'Payroll & Benefits', value: 52, color: '#38BDF8' },
  { name: 'Cloud & Infra', value: 19, color: '#FBBF24' },
  { name: 'Marketing', value: 15, color: '#C084FC' },
  { name: 'Facilities & Admin', value: 14, color: '#FB923C' },
];

const OPS_TEAMS: Record<string, SlicerOption> = {
  'All Teams': { label: 'All Teams', multiplier: 1, deltaAdj: 0 },
  'Service Desk': { label: 'Service Desk', multiplier: 0.39, deltaAdj: 1.4 },
  'Data Engineering': { label: 'Data Engineering', multiplier: 0.25, deltaAdj: -0.9 },
  'Field Support': { label: 'Field Support', multiplier: 0.21, deltaAdj: 0.5 },
  'Billing Ops': { label: 'Billing Ops', multiplier: 0.15, deltaAdj: 2.1 },
};

const OPS_WEEKLY_BASE = [
  { week: 'W1', tickets: 284, sla: 94.2 },
  { week: 'W2', tickets: 312, sla: 93.1 },
  { week: 'W3', tickets: 298, sla: 95.4 },
  { week: 'W4', tickets: 336, sla: 92.8 },
  { week: 'W5', tickets: 274, sla: 96.3 },
  { week: 'W6', tickets: 290, sla: 95.9 },
  { week: 'W7', tickets: 318, sla: 94.8 },
  { week: 'W8', tickets: 268, sla: 97.1 },
];

const OPS_RESOLUTION_BASE = [
  { name: 'Service Desk', hours: 3.4 },
  { name: 'Billing Ops', hours: 4.8 },
  { name: 'Field Support', hours: 7.2 },
  { name: 'Data Engineering', hours: 9.6 },
];

const OPS_PRIORITY_SPLIT = [
  { name: 'Low', value: 42, color: '#94A3B8' },
  { name: 'Medium', value: 36, color: '#38BDF8' },
  { name: 'High', value: 16, color: '#FBBF24' },
  { name: 'Critical', value: 6, color: '#FB923C' },
];

const DASHBOARD_META: {
  id: DashboardId;
  tabLabel: string;
  pageTitle: string;
  description: string;
  moduleTag: string;
  metricsPreview: string;
  icon: typeof TrendingUp;
}[] = [
  {
    id: 'sales',
    tabLabel: 'Executive Sales',
    pageTitle: 'Executive Sales Overview',
    description: 'Revenue vs target tracking, regional contribution, product mix, and channel share with live DAX time-intelligence measures.',
    moduleTag: 'Power BI · Commercial Pack',
    metricsPreview: '£5.4m rev · +14.8% YoY',
    icon: TrendingUp,
  },
  {
    id: 'finance',
    tabLabel: 'Finance P&L',
    pageTitle: 'Finance P&L & Margin Control',
    description: 'Monthly revenue against operating cost, budget variance waterfall bars, and cost-centre split built on star-schema ledger tables.',
    moduleTag: 'Power BI · Finance Pack',
    metricsPreview: '33.2% margin · £316k var',
    icon: Wallet,
  },
  {
    id: 'operations',
    tabLabel: 'Operations SLA',
    pageTitle: 'Operations & Delivery SLA',
    description: 'Weekly ticket throughput paired with SLA compliance trends, resolution times by team, and priority breakdown for ops leads.',
    moduleTag: 'Power BI · Ops Pack',
    metricsPreview: '95.1% SLA · 2,380 tickets',
    icon: Activity,
  },
];

const tooltipStyle = {
  backgroundColor: '#0F1D36',
  border: '1px solid #1E355C',
  borderRadius: '8px',
  color: '#F1F5F9',
  fontSize: '12px',
  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
};

export default function PowerBiShowcase() {
  const [activeDashboard, setActiveDashboard] = useState<DashboardId>('sales');
  const [salesRegion, setSalesRegion] = useState<string>('All Regions');
  const [financeDept, setFinanceDept] = useState<string>('All Departments');
  const [opsTeam, setOpsTeam] = useState<string>('All Teams');

  const salesData = useMemo(() => {
    const opt = SALES_REGIONS[salesRegion] ?? SALES_REGIONS['All Regions'];
    const monthly = SALES_MONTHLY_BASE.map((row) => ({
      month: row.month,
      revenue: Math.round(row.revenue * opt.multiplier),
      target: Math.round(row.target * opt.multiplier),
      deals: Math.max(4, Math.round(row.deals * opt.multiplier)),
    }));
    const products = SALES_BY_PRODUCT.map((item) => ({
      name: item.name,
      value: Math.round(item.value * opt.multiplier),
    }));
    const totalRev = monthly.reduce((sum, r) => sum + r.revenue, 0);
    const totalTarget = monthly.reduce((sum, r) => sum + r.target, 0);
    const totalDeals = monthly.reduce((sum, r) => sum + r.deals, 0);
    const attainment = totalTarget > 0 ? (totalRev / totalTarget) * 100 : 0;
    const avgDeal = totalDeals > 0 ? (totalRev * 1000) / totalDeals : 0;
    const yoy = 14.8 + opt.deltaAdj;
    return { monthly, products, totalRev, attainment, totalDeals, avgDeal, yoy };
  }, [salesRegion]);

  const financeData = useMemo(() => {
    const opt = FINANCE_DEPTS[financeDept] ?? FINANCE_DEPTS['All Departments'];
    const monthly = FINANCE_MONTHLY_BASE.map((row) => ({
      month: row.month,
      revenue: Math.round(row.revenue * opt.multiplier),
      cost: Math.round(row.cost * opt.multiplier),
      variance: Math.round(row.variance * opt.multiplier),
    }));
    const totalRev = monthly.reduce((sum, r) => sum + r.revenue, 0);
    const totalCost = monthly.reduce((sum, r) => sum + r.cost, 0);
    const totalVar = monthly.reduce((sum, r) => sum + r.variance, 0);
    const grossProfit = totalRev - totalCost;
    const marginPct = totalRev > 0 ? (grossProfit / totalRev) * 100 + opt.deltaAdj : 0;
    return { monthly, totalRev, grossProfit, totalVar, marginPct };
  }, [financeDept]);

  const opsData = useMemo(() => {
    const opt = OPS_TEAMS[opsTeam] ?? OPS_TEAMS['All Teams'];
    const weekly = OPS_WEEKLY_BASE.map((row) => ({
      week: row.week,
      tickets: Math.round(row.tickets * opt.multiplier),
      sla: Number(Math.min(99.5, Math.max(85, row.sla + opt.deltaAdj * 0.6)).toFixed(1)),
    }));
    const totalTickets = weekly.reduce((sum, r) => sum + r.tickets, 0);
    const avgSla = weekly.reduce((sum, r) => sum + r.sla, 0) / weekly.length;
    const backlog = Math.max(8, Math.round(142 * opt.multiplier));
    const avgHours = Number(Math.max(2.1, 5.4 - opt.deltaAdj * 0.35).toFixed(1));
    const resolution =
      opsTeam === 'All Teams'
        ? OPS_RESOLUTION_BASE
        : OPS_RESOLUTION_BASE.filter((r) => r.name === opsTeam);
    return { weekly, totalTickets, avgSla, backlog, avgHours, resolution };
  }, [opsTeam]);

  const activeMeta = DASHBOARD_META.find((d) => d.id === activeDashboard) ?? DASHBOARD_META[0];

  return (
    <section
      id="dashboards"
      className="bg-[#E4E8FA] border-b border-[#C7CFF0] py-20 lg:py-24"
    >
      <div className="w-full px-6 md:px-10 lg:px-14 xl:px-16">
        {/* Full-width unified section header */}
        <div className="w-full mb-10 pb-6 border-b border-[#BAC4EB]">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#24389c] mb-2.5">Power BI dashboards</p>
          <h2 className="font-display font-extrabold tracking-[-0.03em] text-[#09124f] leading-[1.08] text-[clamp(1.6rem,2.85vw,3.35rem)] w-full">
            Sample Power BI dashboards built for real business decisions
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-slate-700 w-full">
            Preview three interactive example dashboards illustrating the KPI packs, visual hierarchies, and live slicers delegates learn to design and publish. Figures use illustrative sample data.
          </p>
        </div>

        {/* 3-card dashboard switcher strip */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6"
          role="tablist"
          aria-label="Sample Power BI dashboards"
        >
          {DASHBOARD_META.map((item) => {
            const Icon = item.icon;
            const isSelected = activeDashboard === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveDashboard(item.id)}
                className={`text-left px-4 py-3.5 rounded-lg border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#09124f] border-[#09124f] text-white shadow-sm'
                    : 'bg-white border-[#C5CEF0] text-slate-700 hover:border-[#283eb0] hover:text-[#09124f]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? 'text-indigo-200' : 'text-slate-600'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item.tabLabel}</span>
                  </span>
                  <span
                    className={`font-mono text-xs font-medium tabular-nums whitespace-nowrap ${
                      isSelected ? 'text-indigo-200' : 'text-[#24389c]'
                    }`}
                  >
                    {item.metricsPreview}
                  </span>
                </div>
                <span
                  className={`block text-xs mt-1 line-clamp-1 ${
                    isSelected ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  {item.moduleTag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Dark Power BI report canvas */}
        <div className="bg-[#060D1A] border border-slate-800 rounded-xl overflow-hidden shadow-xl">
          {/* Top report toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-[#0F1D36] border-b border-slate-800">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="w-8 h-8 rounded-md bg-amber-400/15 border border-amber-400/40 flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <BarChart3 className="w-4 h-4 text-amber-300" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-base sm:text-lg font-bold text-white truncate">
                  {activeMeta.pageTitle}
                </h3>
                <p className="text-xs text-slate-300 truncate">
                  {activeMeta.moduleTag} · Sample report preview
                </p>
              </div>
            </div>

            {/* Interactive slicer control */}
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
                <Filter className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Slicer</span>
              </span>

              {activeDashboard === 'sales' && (
                <>
                  <label htmlFor="pbi-sales-region" className="sr-only">
                    Filter sales by region
                  </label>
                  <select
                    id="pbi-sales-region"
                    value={salesRegion}
                    onChange={(e) => setSalesRegion(e.target.value)}
                    className="text-xs sm:text-sm font-medium text-slate-100 bg-[#0B1528] border border-slate-700/90 rounded-lg px-3 py-1.5 cursor-pointer"
                  >
                    {Object.keys(SALES_REGIONS).map((region) => (
                      <option key={region} value={region}>
                        {region}
                      </option>
                    ))}
                  </select>
                </>
              )}

              {activeDashboard === 'finance' && (
                <>
                  <label htmlFor="pbi-finance-dept" className="sr-only">
                    Filter finance by department
                  </label>
                  <select
                    id="pbi-finance-dept"
                    value={financeDept}
                    onChange={(e) => setFinanceDept(e.target.value)}
                    className="text-xs sm:text-sm font-medium text-slate-100 bg-[#0B1528] border border-slate-700/90 rounded-lg px-3 py-1.5 cursor-pointer"
                  >
                    {Object.keys(FINANCE_DEPTS).map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </>
              )}

              {activeDashboard === 'operations' && (
                <>
                  <label htmlFor="pbi-ops-team" className="sr-only">
                    Filter operations by team
                  </label>
                  <select
                    id="pbi-ops-team"
                    value={opsTeam}
                    onChange={(e) => setOpsTeam(e.target.value)}
                    className="text-xs sm:text-sm font-medium text-slate-100 bg-[#0B1528] border border-slate-700/90 rounded-lg px-3 py-1.5 cursor-pointer"
                  >
                    {Object.keys(OPS_TEAMS).map((team) => (
                      <option key={team} value={team}>
                        {team}
                      </option>
                    ))}
                  </select>
                </>
              )}
            </div>
          </div>

          {/* Canvas body */}
          <div className="p-5 sm:p-6 space-y-6 bg-[#060D1A]">
            <p className="text-sm text-slate-300 leading-relaxed">{activeMeta.description}</p>

            {/* SALES DASHBOARD */}
            {activeDashboard === 'sales' && (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-4">
                    <p className="text-xs text-slate-300">Total Revenue (YTD)</p>
                    <p className="font-mono text-2xl font-bold text-white tabular-nums mt-1">
                      £{(salesData.totalRev / 1000).toFixed(2)}m
                    </p>
                    <p className="text-xs font-medium text-sky-300 mt-1 tabular-nums">
                      +{salesData.yoy.toFixed(1)}% vs prior year
                    </p>
                  </div>
                  <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-4">
                    <p className="text-xs text-slate-300">Target Attainment</p>
                    <p className="font-mono text-2xl font-bold text-sky-300 tabular-nums mt-1">
                      {salesData.attainment.toFixed(1)}%
                    </p>
                    <p className="text-xs text-slate-300 mt-1">Ahead of annual plan</p>
                  </div>
                  <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-4">
                    <p className="text-xs text-slate-300">Closed Deals</p>
                    <p className="font-mono text-2xl font-bold text-white tabular-nums mt-1">
                      {salesData.totalDeals.toLocaleString('en-GB')}
                    </p>
                    <p className="text-xs font-medium text-sky-300 mt-1">+9.4% conversion</p>
                  </div>
                  <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-4">
                    <p className="text-xs text-slate-300">Average Deal Size</p>
                    <p className="font-mono text-2xl font-bold text-white tabular-nums mt-1">
                      £{Math.round(salesData.avgDeal).toLocaleString('en-GB')}
                    </p>
                    <p className="text-xs text-slate-300 mt-1">Rolling 12 months</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-7 bg-[#0B1528] border border-slate-800/90 rounded-lg p-5">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                      <div>
                        <p className="text-sm font-semibold text-white">
                          Monthly Revenue vs Target (£k)
                        </p>
                        <p className="text-xs text-slate-300 mt-0.5">
                          Actuals (bars) against monthly budget (line)
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-slate-200">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-sm bg-[#38BDF8]" aria-hidden="true" />
                          Revenue
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-3 h-0.5 bg-[#FBBF24]" aria-hidden="true" />
                          Target
                        </span>
                      </div>
                    </div>
                    <div className="h-[260px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={salesData.monthly} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1E355C" vertical={false} />
                          <XAxis dataKey="month" stroke="#64748B" tick={{ fill: '#CBD5E1', fontSize: 12 }} axisLine={false} tickLine={false} />
                          <YAxis stroke="#64748B" tick={{ fill: '#CBD5E1', fontSize: 12 }} axisLine={false} tickLine={false} />
                          <Tooltip
                            contentStyle={tooltipStyle}
                            formatter={(val: unknown, name: unknown) => [
                              `£${Number(val).toLocaleString('en-GB')}k`,
                              name === 'revenue' ? 'Revenue' : 'Target',
                            ]}
                          />
                          <Bar dataKey="revenue" fill="#38BDF8" radius={[4, 4, 0, 0]} maxBarSize={28} />
                          <Line type="monotone" dataKey="target" stroke="#FBBF24" strokeWidth={2.5} dot={{ r: 2.5, fill: '#FBBF24' }} />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="lg:col-span-5 grid grid-cols-1 gap-4">
                    <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-5">
                      <p className="text-sm font-semibold text-white mb-1">Revenue by Product Line (£k)</p>
                      <p className="text-xs text-slate-300 mb-3">Sorted descending contribution</p>
                      <div className="h-[130px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={salesData.products} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
                            <XAxis type="number" hide />
                            <YAxis type="category" dataKey="name" width={128} tick={{ fill: '#E2E8F0', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <Tooltip
                              contentStyle={tooltipStyle}
                              formatter={(val: unknown) => [`£${Number(val).toLocaleString('en-GB')}k`, 'Revenue']}
                            />
                            <Bar dataKey="value" fill="#60A5FA" radius={[0, 4, 4, 0]} barSize={16} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-5 flex items-center gap-4">
                      <div className="h-[110px] w-[110px] shrink-0">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={SALES_CHANNELS}
                              dataKey="value"
                              nameKey="name"
                              innerRadius={32}
                              outerRadius={48}
                              paddingAngle={3}
                              stroke="#0B1528"
                              strokeWidth={1.5}
                            >
                              {SALES_CHANNELS.map((entry) => (
                                <Cell key={entry.name} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip
                              contentStyle={tooltipStyle}
                              formatter={(val: unknown) => [`${val}%`, 'Share']}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white mb-2">Sales Channel Mix</p>
                        <ul className="space-y-1.5">
                          {SALES_CHANNELS.map((c) => (
                            <li key={c.name} className="flex items-center justify-between text-xs gap-2">
                              <span className="flex items-center gap-2 text-slate-200 truncate">
                                <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: c.color }} aria-hidden="true" />
                                {c.name}
                              </span>
                              <span className="font-mono text-white tabular-nums">{c.value}%</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* FINANCE DASHBOARD */}
            {activeDashboard === 'finance' && (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-4">
                    <p className="text-xs text-slate-300">Net Revenue (FY)</p>
                    <p className="font-mono text-2xl font-bold text-white tabular-nums mt-1">
                      £{(financeData.totalRev / 1000).toFixed(2)}m
                    </p>
                    <p className="text-xs text-slate-300 mt-1">Recognised ledger total</p>
                  </div>
                  <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-4">
                    <p className="text-xs text-slate-300">Gross Profit</p>
                    <p className="font-mono text-2xl font-bold text-sky-300 tabular-nums mt-1">
                      £{(financeData.grossProfit / 1000).toFixed(2)}m
                    </p>
                    <p className="text-xs text-slate-300 mt-1">Revenue less opex</p>
                  </div>
                  <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-4">
                    <p className="text-xs text-slate-300">Operating Margin</p>
                    <p className="font-mono text-2xl font-bold text-white tabular-nums mt-1">
                      {financeData.marginPct.toFixed(1)}%
                    </p>
                    <p className="text-xs font-medium text-sky-300 mt-1">+2.1 pts YoY</p>
                  </div>
                  <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-4">
                    <p className="text-xs text-slate-300">Variance to Budget</p>
                    <p className={`font-mono text-2xl font-bold tabular-nums mt-1 ${financeData.totalVar >= 0 ? 'text-sky-300' : 'text-orange-300'}`}>
                      {financeData.totalVar >= 0 ? '+' : ''}£{financeData.totalVar.toLocaleString('en-GB')}k
                    </p>
                    <p className="text-xs text-slate-300 mt-1">
                      {financeData.totalVar >= 0 ? 'Favourable cumulative' : 'Adverse cumulative'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-7 bg-[#0B1528] border border-slate-800/90 rounded-lg p-5">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                      <div>
                        <p className="text-sm font-semibold text-white">Revenue vs Operating Cost (£k)</p>
                        <p className="text-xs text-slate-300 mt-0.5">12-month margin spread trend</p>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-slate-200">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-sm bg-[#38BDF8]" aria-hidden="true" />
                          Revenue
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-sm bg-[#FBBF24]" aria-hidden="true" />
                          Opex
                        </span>
                      </div>
                    </div>
                    <div className="h-[260px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={financeData.monthly} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                          <defs>
                            <linearGradient id="finRevGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.32} />
                              <stop offset="95%" stopColor="#38BDF8" stopOpacity={0.02} />
                            </linearGradient>
                            <linearGradient id="finCostGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#FBBF24" stopOpacity={0.22} />
                              <stop offset="95%" stopColor="#FBBF24" stopOpacity={0.02} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1E355C" vertical={false} />
                          <XAxis dataKey="month" stroke="#64748B" tick={{ fill: '#CBD5E1', fontSize: 12 }} axisLine={false} tickLine={false} />
                          <YAxis stroke="#64748B" tick={{ fill: '#CBD5E1', fontSize: 12 }} axisLine={false} tickLine={false} />
                          <Tooltip
                            contentStyle={tooltipStyle}
                            formatter={(val: unknown, name: unknown) => [
                              `£${Number(val).toLocaleString('en-GB')}k`,
                              name === 'revenue' ? 'Revenue' : 'Operating Cost',
                            ]}
                          />
                          <Area type="monotone" dataKey="revenue" stroke="#38BDF8" strokeWidth={2.2} fill="url(#finRevGrad)" />
                          <Area type="monotone" dataKey="cost" stroke="#FBBF24" strokeWidth={2} fill="url(#finCostGrad)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="lg:col-span-5 grid grid-cols-1 gap-4">
                    <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-5">
                      <p className="text-sm font-semibold text-white mb-1">Monthly Variance to Budget (£k)</p>
                      <p className="text-xs text-slate-200 mb-3 flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-sm bg-[#38BDF8]" aria-hidden="true" />
                          Blue above 0 = favourable
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-sm bg-[#FB923C]" aria-hidden="true" />
                          Orange below 0 = adverse
                        </span>
                      </p>
                      <div className="h-[130px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={financeData.monthly} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                            <XAxis dataKey="month" tick={{ fill: '#CBD5E1', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: '#CBD5E1', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <ReferenceLine y={0} stroke="#475569" />
                            <Tooltip
                              contentStyle={tooltipStyle}
                              formatter={(val: unknown) => {
                                const num = Number(val);
                                return [
                                  `${num >= 0 ? '+' : ''}£${num}k (${num >= 0 ? 'favourable' : 'adverse'})`,
                                  'Variance',
                                ];
                              }}
                            />
                            <Bar dataKey="variance" radius={[2, 2, 0, 0]} maxBarSize={14}>
                              {financeData.monthly.map((entry) => (
                                <Cell key={entry.month} fill={entry.variance >= 0 ? '#38BDF8' : '#FB923C'} />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-5 flex items-center gap-4">
                      <div className="h-[110px] w-[110px] shrink-0">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={FINANCE_EXPENSE_SPLIT}
                              dataKey="value"
                              nameKey="name"
                              innerRadius={32}
                              outerRadius={48}
                              paddingAngle={3}
                              stroke="#0B1528"
                              strokeWidth={1.5}
                            >
                              {FINANCE_EXPENSE_SPLIT.map((entry) => (
                                <Cell key={entry.name} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip
                              contentStyle={tooltipStyle}
                              formatter={(val: unknown) => [`${val}%`, 'Share']}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white mb-2">Cost Structure</p>
                        <ul className="space-y-1.5">
                          {FINANCE_EXPENSE_SPLIT.map((c) => (
                            <li key={c.name} className="flex items-center justify-between text-xs gap-2">
                              <span className="flex items-center gap-2 text-slate-200 truncate">
                                <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: c.color }} aria-hidden="true" />
                                {c.name}
                              </span>
                              <span className="font-mono text-white tabular-nums">{c.value}%</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* OPERATIONS DASHBOARD */}
            {activeDashboard === 'operations' && (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-4">
                    <p className="text-xs text-slate-300">On-Time SLA %</p>
                    <p className="font-mono text-2xl font-bold text-sky-300 tabular-nums mt-1">
                      {opsData.avgSla.toFixed(1)}%
                    </p>
                    <p className="text-xs text-slate-300 mt-1">Target threshold 93.0%</p>
                  </div>
                  <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-4">
                    <p className="text-xs text-slate-300">Tickets Resolved (8 wk)</p>
                    <p className="font-mono text-2xl font-bold text-white tabular-nums mt-1">
                      {opsData.totalTickets.toLocaleString('en-GB')}
                    </p>
                    <p className="text-xs font-medium text-sky-300 mt-1">91% first-contact rate</p>
                  </div>
                  <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-4">
                    <p className="text-xs text-slate-300">Open Backlog</p>
                    <p className="font-mono text-2xl font-bold text-amber-300 tabular-nums mt-1">
                      {opsData.backlog}
                    </p>
                    <p className="text-xs text-slate-300 mt-1">Active queued items</p>
                  </div>
                  <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-4">
                    <p className="text-xs text-slate-300">Avg Resolution Time</p>
                    <p className="font-mono text-2xl font-bold text-white tabular-nums mt-1">
                      {opsData.avgHours} hrs
                    </p>
                    <p className="text-xs font-medium text-sky-300 mt-1">-0.8 hrs vs prior</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                  <div className="lg:col-span-7 bg-[#0B1528] border border-slate-800/90 rounded-lg p-5">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                      <div>
                        <p className="text-sm font-semibold text-white">Weekly Ticket Volume &amp; SLA %</p>
                        <p className="text-xs text-slate-300 mt-0.5">Dual-axis throughput vs service compliance</p>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-slate-200">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-sm bg-[#60A5FA]" aria-hidden="true" />
                          Tickets
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-3 h-0.5 bg-[#FBBF24]" aria-hidden="true" />
                          SLA %
                        </span>
                      </div>
                    </div>
                    <div className="h-[260px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={opsData.weekly} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1E355C" vertical={false} />
                          <XAxis dataKey="week" stroke="#64748B" tick={{ fill: '#CBD5E1', fontSize: 12 }} axisLine={false} tickLine={false} />
                          <YAxis yAxisId="left" stroke="#64748B" tick={{ fill: '#CBD5E1', fontSize: 12 }} axisLine={false} tickLine={false} />
                          <YAxis yAxisId="right" orientation="right" domain={[85, 100]} stroke="#64748B" tick={{ fill: '#CBD5E1', fontSize: 12 }} axisLine={false} tickLine={false} unit="%" />
                          <Tooltip contentStyle={tooltipStyle} />
                          <Bar yAxisId="left" dataKey="tickets" fill="#60A5FA" radius={[4, 4, 0, 0]} maxBarSize={32} name="Tickets" />
                          <Line yAxisId="right" type="monotone" dataKey="sla" stroke="#FBBF24" strokeWidth={2.5} dot={{ r: 3, fill: '#FBBF24' }} name="SLA %" />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="lg:col-span-5 grid grid-cols-1 gap-4">
                    <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-5">
                      <p className="text-sm font-semibold text-white mb-1">Avg Resolution Time (Hours)</p>
                      <p className="text-xs text-slate-300 mb-3">Mean business hours to close</p>
                      <div className="h-[130px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={opsData.resolution} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
                            <XAxis type="number" hide />
                            <YAxis type="category" dataKey="name" width={128} tick={{ fill: '#E2E8F0', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <Tooltip
                              contentStyle={tooltipStyle}
                              formatter={(val: unknown) => [`${val} hrs`, 'Avg Resolution']}
                            />
                            <Bar dataKey="hours" fill="#38BDF8" radius={[0, 4, 4, 0]} barSize={16} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="bg-[#0B1528] border border-slate-800/90 rounded-lg p-5 flex items-center gap-4">
                      <div className="h-[110px] w-[110px] shrink-0">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie
                              data={OPS_PRIORITY_SPLIT}
                              dataKey="value"
                              nameKey="name"
                              innerRadius={32}
                              outerRadius={48}
                              paddingAngle={3}
                              stroke="#0B1528"
                              strokeWidth={1.5}
                            >
                              {OPS_PRIORITY_SPLIT.map((entry) => (
                                <Cell key={entry.name} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip
                              contentStyle={tooltipStyle}
                              formatter={(val: unknown) => [`${val}%`, 'Share']}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white mb-2">Priority Breakdown</p>
                        <ul className="space-y-1.5">
                          {OPS_PRIORITY_SPLIT.map((c) => (
                            <li key={c.name} className="flex items-center justify-between text-xs gap-2">
                              <span className="flex items-center gap-2 text-slate-200 truncate">
                                <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: c.color }} aria-hidden="true" />
                                {c.name}
                              </span>
                              <span className="font-mono text-white tabular-nums">{c.value}%</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Power BI bottom page tabs bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2 bg-[#0F1D36] border-t border-slate-800">
            <div className="flex items-center gap-1 overflow-x-auto">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 pr-2 mr-1 border-r border-slate-700/80 whitespace-nowrap">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                Pages
              </span>
              {DASHBOARD_META.map((item) => {
                const active = item.id === activeDashboard;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveDashboard(item.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-t transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                      active
                        ? 'text-white font-semibold bg-[#0B1528] border-cyan-400'
                        : 'text-slate-300 hover:text-white border-transparent'
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-slate-300">
              Illustrative dummy data · Interactive slicers &amp; tooltips
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
