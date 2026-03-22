import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie
} from "recharts";
import {
  DollarSign, TrendingUp, Package, Cpu, Globe, Bot, Map,
  AlertTriangle, Activity, Users, Clock, ArrowUpRight, Zap
} from "lucide-react";

const REVENUE_DATA = [
  { month: "M1", rev: 12, units: 10 },
  { month: "M2", rev: 25, units: 20 },
  { month: "M3", rev: 37, units: 30 },
  { month: "M4", rev: 50, units: 40 },
  { month: "M5", rev: 62, units: 50 },
  { month: "M6", rev: 75, units: 60 },
  { month: "M7", rev: 87, units: 70 },
  { month: "M8", rev: 100, units: 80 },
  { month: "M9", rev: 100, units: 80 },
  { month: "M10", rev: 112, units: 90 },
  { month: "M11", rev: 112, units: 90 },
  { month: "M12", rev: 125, units: 100 },
];

const UNIT_COSTS = [
  { label: "Jetson Orin Nano Super", value: 249, color: "#3b82f6" },
  { label: "Actuators ×5", value: 175, color: "#8b5cf6" },
  { label: "Controller + PSU", value: 55, color: "#22d3ee" },
  { label: "Printed Shell (In-House)", value: 35.75, color: "#4ade80" },
  { label: "Sensors / Camera / Wiring", value: 35, color: "#fbbf24" },
  { label: "Fasteners / Hardware", value: 18, color: "#f87171" },
  { label: "Packaging", value: 12, color: "#a78bfa" },
  { label: "Assembly Labor (2.5 hrs)", value: 80, color: "#34d399" },
  { label: "Programming (1 hr)", value: 55, color: "#fb923c" },
];

const TOTAL_COGS = UNIT_COSTS.reduce((s, c) => s + c.value, 0);
const ASP = 1249;
const GROSS_MARGIN = Math.round(((ASP - TOTAL_COGS) / ASP) * 100);

const VERSION_LOG = [
  { ver: "v63", desc: "Adjacency cross-promo funnels, OEM vertical solutions, clinical AI bundles" },
  { ver: "v62", desc: "Adjacency products and cross-promo expanded" },
  { ver: "v61", desc: "AI agent registry, multi-agent orchestration, agent command center" },
  { ver: "v60", desc: "Apple device standards, Liquid Glass theme, VisionOS spatial UI" },
  { ver: "v59", desc: "Microsoft 365 / Azure integration, Teams spatial workspace" },
  { ver: "v58", desc: "Meta Quest 3 / Horizon integration, spatial hand twin" },
];

const KPIS = [
  { label: "List Price (ASP)", value: "$1,249", sub: "Per unit", icon: DollarSign, color: "text-blue-400" },
  { label: "Gross Margin", value: `${GROSS_MARGIN}%`, sub: "In-house production", icon: TrendingUp, color: "text-green-400" },
  { label: "Year 1 Units", value: "750", sub: "10 → 100 units/mo", icon: Package, color: "text-purple-400" },
  { label: "Year 1 Revenue", value: "$937K", sub: "Base case forecast", icon: Activity, color: "text-cyan-400" },
  { label: "Printer Farm", value: "6×", sub: "Bambu X1 Carbon", icon: Cpu, color: "text-amber-400" },
  { label: "AI Agents", value: "6", sub: "Planned registry", icon: Bot, color: "text-pink-400" },
];

const QUICK_LINKS = [
  { href: "/financial", icon: TrendingUp, label: "Financial Model", desc: "P&L, cash waterfall, scenarios", color: "text-green-400" },
  { href: "/oem", icon: Globe, label: "OEM Ecosystem", desc: "White-label catalog, bundles", color: "text-blue-400" },
  { href: "/robots", icon: Cpu, label: "Robot Compat.", desc: "5 robot families, cell layouts", color: "text-purple-400" },
  { href: "/agents", icon: Bot, label: "AI Agent Registry", desc: "6 agents, ROI model", color: "text-cyan-400" },
  { href: "/roadmap", icon: Map, label: "Product Roadmap", desc: "SKUs, release waves, NPI", color: "text-amber-400" },
  { href: "/risk", icon: AlertTriangle, label: "Risk & Ops", desc: "Risk heatmap, staffing, milestones", color: "text-red-400" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="glass rounded-lg p-2.5 text-xs">
        <div className="text-gray-400 mb-1">{label}</div>
        <div className="text-white font-semibold">${payload[0].value}K revenue</div>
        <div className="text-gray-400">{payload[0].payload.units} units</div>
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">DOGE-GRIP ORIN™</h1>
            <p className="text-sm text-gray-400 mt-0.5">Business Intelligence Dashboard · v63</p>
            <p className="text-xs text-gray-600 mt-1">
              AI-powered robotic hand on NVIDIA Jetson Orin Nano Super · 6-printer Bambu X1 Carbon farm · Full OEM white-label ecosystem · 200+ operational model sheets
            </p>
          </div>
          <div className="ml-auto flex items-center gap-1.5 flex-shrink-0">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot" />
            <span className="text-xs text-green-400 font-mono">MODEL LIVE</span>
          </div>
        </div>
      </motion.div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {KPIS.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass rounded-xl p-4"
          >
            <kpi.icon className={`w-4 h-4 ${kpi.color} mb-2`} />
            <div className="text-lg font-bold text-white">{kpi.value}</div>
            <div className="text-[10px] text-gray-500 mt-0.5">{kpi.sub}</div>
            <div className="text-[9px] text-gray-700 mt-1 uppercase tracking-wide">{kpi.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue chart */}
        <div className="lg:col-span-2 glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-white">Year 1 Revenue Forecast</h2>
              <p className="text-[10px] text-gray-500 mt-0.5">Base case · In-house production · $K/month</p>
            </div>
            <span className="text-[10px] text-green-400 bg-green-500/10 px-2 py-0.5 rounded-full">+900% growth</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={REVENUE_DATA} barSize={14}>
              <XAxis dataKey="month" tick={{ fill: "#4b5563", fontSize: 9 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#4b5563", fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}K`} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
              <Bar dataKey="rev" radius={[3, 3, 0, 0]}>
                {REVENUE_DATA.map((_, i) => (
                  <Cell key={i} fill={i === REVENUE_DATA.length - 1 ? "#4ade80" : "#3b82f6"} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5 text-[10px]">
            <span className="text-gray-500">Total Y1: <span className="text-white font-semibold">$937K</span></span>
            <span className="text-gray-500">Peak month: <span className="text-white font-semibold">$125K</span></span>
            <span className="text-gray-500">Units: <span className="text-white font-semibold">750</span></span>
          </div>
        </div>

        {/* Unit cost donut */}
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-white">Unit Cost Breakdown</h2>
            <span className="text-[10px] text-gray-500">In-house BOM + labor</span>
          </div>
          <div className="flex justify-center mb-3">
            <div className="relative w-28 h-28">
              <PieChart width={112} height={112}>
                <Pie data={UNIT_COSTS} dataKey="value" cx={52} cy={52} innerRadius={32} outerRadius={52} paddingAngle={2} strokeWidth={0}>
                  {UNIT_COSTS.map((c, i) => <Cell key={i} fill={c.color} fillOpacity={0.85} />)}
                </Pie>
              </PieChart>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-xs font-bold text-white">${Math.round(TOTAL_COGS)}</div>
                <div className="text-[8px] text-gray-500">unit COGS</div>
              </div>
            </div>
          </div>
          <div className="space-y-1.5">
            {UNIT_COSTS.slice(0, 5).map(c => (
              <div key={c.label} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: c.color }} />
                <span className="text-[10px] text-gray-400 flex-1 truncate">{c.label}</span>
                <span className="text-[10px] text-white font-mono">${c.value}</span>
              </div>
            ))}
            <div className="text-[9px] text-gray-600 mt-1">+{UNIT_COSTS.length - 5} more components</div>
          </div>
        </div>
      </div>

      {/* Quick navigation */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-3">Model Sections</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {QUICK_LINKS.map((link, i) => (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={link.href}
                className="glass rounded-xl p-4 flex flex-col gap-2 group transition-all hover:bg-white/[0.07] hover:border-white/[0.14] border border-white/[0.08] block"
              >
                <link.icon className={`w-5 h-5 ${link.color}`} />
                <div>
                  <div className="text-xs font-semibold text-white group-hover:text-blue-300 transition-colors">{link.label}</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">{link.desc}</div>
                </div>
                <ArrowUpRight className="w-3 h-3 text-gray-600 group-hover:text-blue-400 transition-colors ml-auto" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Version log */}
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white">Model Version History</h2>
            <span className="text-[10px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">v63 current</span>
          </div>
          <div className="space-y-2">
            {VERSION_LOG.map((v, i) => (
              <div key={v.ver} className="flex items-start gap-3">
                <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${i === 0 ? "bg-blue-400 pulse-dot" : "bg-gray-600"}`} />
                <div>
                  <span className="text-[10px] font-mono text-blue-300">{v.ver}</span>
                  <span className="text-[10px] text-gray-400 ml-2">{v.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Production assumptions */}
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white">Production Assumptions</h2>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot" />
              <span className="text-[10px] text-green-400">Base Case</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Print Hours / Unit", value: "22 hrs", icon: Clock },
              { label: "Printer Utilization", value: "80%", icon: Activity },
              { label: "Assembly Labor Rate", value: "$32/hr", icon: Users },
              { label: "Programming Rate", value: "$55/hr", icon: Cpu },
              { label: "Launch Inventory", value: "50 units", icon: Package },
              { label: "Working Capital", value: "$75K", icon: DollarSign },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-2 p-2 bg-white/[0.03] rounded-lg">
                <item.icon className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                <div>
                  <div className="text-[10px] text-gray-500">{item.label}</div>
                  <div className="text-xs font-semibold text-white">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-white/5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-gray-500">Gross Margin (in-house)</span>
              <span className="text-sm font-bold text-green-400">{GROSS_MARGIN}%</span>
            </div>
            <div className="mt-1.5 h-1.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${GROSS_MARGIN}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
