import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  AreaChart, Area
} from "recharts";


const SCENARIOS = {
  conservative: {
    label: "Conservative", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20",
    units: 500, revenue: 624500, cogs: 309750, grossProfit: 314750, grossMargin: 50.4,
    opex: 220000, ebitda: 94750, ebitdaMargin: 15.2,
    monthly: [8,15,22,30,38,45,52,58,62,65,68,70].map((u,i) => ({ month: `M${i+1}`, units: u, rev: u*1249/1000 })),
  },
  base: {
    label: "Base Case", color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20",
    units: 750, revenue: 936750, cogs: 464625, grossProfit: 472125, grossMargin: 50.4,
    opex: 280000, ebitda: 192125, ebitdaMargin: 20.5,
    monthly: [10,20,30,40,50,60,70,80,80,90,90,100].map((u,i) => ({ month: `M${i+1}`, units: u, rev: u*1249/1000 })),
  },
  aggressive: {
    label: "Aggressive", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20",
    units: 1200, revenue: 1498800, cogs: 743400, grossProfit: 755400, grossMargin: 50.4,
    opex: 380000, ebitda: 375400, ebitdaMargin: 25.0,
    monthly: [15,30,50,70,90,110,120,130,140,150,150,150].map((u,i) => ({ month: `M${i+1}`, units: u, rev: u*1249/1000 })),
  },
};

const PRODUCTION_SCENARIOS = [
  { label: "In-House Only", asp: 1249, cogs: 714.75, margin: 42.7, color: "#3b82f6" },
  { label: "OEM White-Label", asp: 1499, cogs: 714.75, margin: 52.3, color: "#8b5cf6" },
  { label: "Outsourced Mfg", asp: 1249, cogs: 850, margin: 31.9, color: "#22d3ee" },
  { label: "Robot Integration", asp: 2499, cogs: 950, margin: 62.0, color: "#4ade80" },
];

const CHANNEL_MIX = [
  { channel: "Direct / Website", pct: 40, color: "#3b82f6" },
  { channel: "OEM Partners", pct: 30, color: "#8b5cf6" },
  { channel: "Robot Integrators", pct: 20, color: "#22d3ee" },
  { channel: "Distribution", pct: 10, color: "#4ade80" },
];

const SERVICE_ARR = [
  { tier: "ORIN Cloud Basic", price: 49, desc: "OTA updates, telemetry", color: "#3b82f6" },
  { tier: "ORIN Cloud Pro", price: 149, desc: "AI agent suite, analytics", color: "#8b5cf6" },
  { tier: "ORIN Enterprise", price: 499, desc: "Multi-unit, SLA, custom agents", color: "#22d3ee" },
];

const fmt = (n: number) => n >= 1e6 ? `$${(n/1e6).toFixed(2)}M` : `$${(n/1000).toFixed(0)}K`;

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="glass rounded-lg p-2.5 text-xs">
        <div className="text-gray-400 mb-1">{label}</div>
        {payload.map((p: any) => (
          <div key={p.name} style={{ color: p.color }} className="font-semibold">
            {p.name}: {typeof p.value === 'number' && p.name === 'rev' ? `$${p.value.toFixed(0)}K` : p.value}
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function Financial() {
  const [scenario, setScenario] = useState<keyof typeof SCENARIOS>("base");
  const s = SCENARIOS[scenario];

  const cashWaterfall = [
    { name: "Revenue", value: s.revenue, color: "#4ade80" },
    { name: "COGS", value: -s.cogs, color: "#f87171" },
    { name: "Gross Profit", value: s.grossProfit, color: "#3b82f6" },
    { name: "OpEx", value: -s.opex, color: "#f87171" },
    { name: "EBITDA", value: s.ebitda, color: s.ebitda > 0 ? "#4ade80" : "#f87171" },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold text-white">Financial Model</h1>
          <p className="text-xs text-gray-500 mt-0.5">P&L · Cash Waterfall · Scenario Analysis · Channel Mix</p>
        </div>
        {/* Scenario selector */}
        <div className="flex gap-2">
          {(Object.keys(SCENARIOS) as Array<keyof typeof SCENARIOS>).map(k => (
            <button
              key={k}
              onClick={() => setScenario(k)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all
                ${scenario === k ? `${SCENARIOS[k].bg} ${SCENARIOS[k].border} ${SCENARIOS[k].color}` : "border-white/10 text-gray-500 hover:text-white hover:bg-white/5"}`}
            >
              {SCENARIOS[k].label}
            </button>
          ))}
        </div>
      </div>

      {/* P&L Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: "Revenue", value: fmt(s.revenue), color: "text-green-400" },
          { label: "COGS", value: fmt(s.cogs), color: "text-red-400" },
          { label: "Gross Profit", value: fmt(s.grossProfit), color: "text-blue-400" },
          { label: "Gross Margin", value: `${s.grossMargin}%`, color: "text-purple-400" },
          { label: "EBITDA", value: fmt(s.ebitda), color: s.ebitda > 0 ? "text-green-400" : "text-red-400" },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="glass rounded-xl p-4"
          >
            <div className={`text-lg font-bold ${item.color}`}>{item.value}</div>
            <div className="text-[10px] text-gray-500 mt-1 uppercase tracking-wide">{item.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly revenue */}
        <div className="glass rounded-xl p-5">
          <h2 className="text-sm font-semibold text-white mb-4">Monthly Revenue Ramp</h2>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={s.monthly}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fill: "#4b5563", fontSize: 9 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#4b5563", fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}K`} />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: "rgba(255,255,255,0.1)" }} />
              <Area type="monotone" dataKey="rev" name="rev" stroke="#3b82f6" fill="url(#revGrad)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Cash waterfall */}
        <div className="glass rounded-xl p-5">
          <h2 className="text-sm font-semibold text-white mb-4">Cash Waterfall — Year 1</h2>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={cashWaterfall} barSize={28}>
              <XAxis dataKey="name" tick={{ fill: "#4b5563", fontSize: 9 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#4b5563", fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `$${Math.abs(v/1000).toFixed(0)}K`} />
              <Tooltip
                cursor={{ fill: "rgba(255,255,255,0.03)" }}
                formatter={(v: any) => [`${v < 0 ? "-" : ""}${fmt(Math.abs(v as number))}`, ""]}
                contentStyle={{ background: "#0d1630", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, fontSize: 11 }}
              />
              <Bar dataKey="value" radius={[3, 3, 0, 0]}>
                {cashWaterfall.map((entry, i) => (
                  <Cell key={i} fill={entry.color} fillOpacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Production scenarios table */}
      <div className="glass rounded-xl p-5">
        <h2 className="text-sm font-semibold text-white mb-4">Production Scenario Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-gray-500 pb-2 font-medium">Scenario</th>
                <th className="text-right text-gray-500 pb-2 font-medium">ASP</th>
                <th className="text-right text-gray-500 pb-2 font-medium">COGS</th>
                <th className="text-right text-gray-500 pb-2 font-medium">Gross Margin</th>
                <th className="text-right text-gray-500 pb-2 font-medium">Margin Bar</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCTION_SCENARIOS.map((ps, i) => (
                <tr key={ps.label} className="border-b border-white/[0.03]">
                  <td className="py-2.5">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: ps.color }} />
                      <span className="text-white font-medium">{ps.label}</span>
                    </div>
                  </td>
                  <td className="text-right text-white font-mono">${ps.asp.toLocaleString()}</td>
                  <td className="text-right text-gray-400 font-mono">${ps.cogs.toFixed(2)}</td>
                  <td className="text-right font-semibold" style={{ color: ps.color }}>{ps.margin}%</td>
                  <td className="text-right py-2.5 pl-4">
                    <div className="h-1.5 bg-white/5 rounded-full w-32 ml-auto overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: ps.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${ps.margin}%` }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Channel mix + Service ARR */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass rounded-xl p-5">
          <h2 className="text-sm font-semibold text-white mb-4">Revenue Channel Mix</h2>
          <div className="space-y-3">
            {CHANNEL_MIX.map((c, i) => (
              <div key={c.channel}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-400">{c.channel}</span>
                  <span className="text-xs font-semibold text-white">{c.pct}%</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: c.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${c.pct}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-white/5 text-[10px] text-gray-500">
            Channel mix based on Year 1 base case assumptions. OEM and integrator channels scale in Q3–Q4.
          </div>
        </div>

        <div className="glass rounded-xl p-5">
          <h2 className="text-sm font-semibold text-white mb-4">Service ARR Tiers</h2>
          <div className="space-y-3">
            {SERVICE_ARR.map((tier, i) => (
              <motion.div
                key={tier.tier}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-3 rounded-lg bg-white/[0.03] border border-white/[0.05]"
              >
                <div>
                  <div className="text-xs font-semibold text-white">{tier.tier}</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">{tier.desc}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold" style={{ color: tier.color }}>${tier.price}</div>
                  <div className="text-[9px] text-gray-600">/mo per unit</div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-white/5">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-gray-500">Potential ARR at 100 units (Pro)</span>
              <span className="text-white font-semibold">$178.8K/yr</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
