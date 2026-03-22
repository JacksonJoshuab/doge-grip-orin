import { motion } from "framer-motion";
import { Users, CheckCircle, Clock, Circle } from "lucide-react";

const RISKS = [
  {
    id: "R1",
    category: "Supply Chain",
    title: "Jetson Orin Nano Super availability",
    likelihood: 3,
    impact: 5,
    mitigation: "Dual-source with Seeed Studio + Arrow. Safety stock of 60 units (6-week buffer).",
    owner: "Ops",
    color: "#f87171",
  },
  {
    id: "R2",
    category: "Technical",
    title: "Actuator failure rate exceeds 2% in field",
    likelihood: 2,
    impact: 4,
    mitigation: "100% burn-in testing. Warranty replacement program. Supplier SLA for 48hr parts.",
    owner: "Engineering",
    color: "#fbbf24",
  },
  {
    id: "R3",
    category: "Market",
    title: "Slower OEM adoption than forecast",
    likelihood: 3,
    impact: 4,
    mitigation: "Conservative channel mix assumption. Direct channel as fallback. Pilot program with 3 anchor OEMs.",
    owner: "Sales",
    color: "#fbbf24",
  },
  {
    id: "R4",
    category: "Regulatory",
    title: "FDA 510(k) delay for Medical SKU",
    likelihood: 4,
    impact: 3,
    mitigation: "Medical SKU isolated to Wave 3. Revenue model not dependent on Medical in Year 1–2.",
    owner: "Legal",
    color: "#fbbf24",
  },
  {
    id: "R5",
    category: "Financial",
    title: "Working capital shortfall at scale",
    likelihood: 2,
    impact: 5,
    mitigation: "Net-30 payment terms with OEMs. $75K working capital reserve. Series A target at 100 units/mo.",
    owner: "Finance",
    color: "#f87171",
  },
  {
    id: "R6",
    category: "Technical",
    title: "Print farm throughput bottleneck",
    likelihood: 2,
    impact: 3,
    mitigation: "6th printer added at 80 units/mo. Outsourced shell option at 100+ units/mo.",
    owner: "Ops",
    color: "#4ade80",
  },
  {
    id: "R7",
    category: "Competitive",
    title: "Large robotics OEM enters market",
    likelihood: 3,
    impact: 3,
    mitigation: "Differentiate on price, open SDK, and AI agent ecosystem. OEM partnerships create switching costs.",
    owner: "Strategy",
    color: "#4ade80",
  },
  {
    id: "R8",
    category: "Talent",
    title: "Key engineering hire delays",
    likelihood: 3,
    impact: 3,
    mitigation: "Contractor-first strategy. University partnerships for research roles. Competitive equity package.",
    owner: "HR",
    color: "#4ade80",
  },
];

const STAFF = [
  { role: "Founder / CEO", fte: 1, rate: 0, type: "Equity", dept: "Leadership" },
  { role: "Lead Robotics Engineer", fte: 1, rate: 120000, type: "FT", dept: "Engineering" },
  { role: "Embedded Systems Engineer", fte: 1, rate: 110000, type: "FT", dept: "Engineering" },
  { role: "Assembly Technician", fte: 2, rate: 32 * 2080, type: "FT", dept: "Operations" },
  { role: "QA Technician", fte: 1, rate: 28 * 2080, type: "FT", dept: "Operations" },
  { role: "Sales / BD Manager", fte: 1, rate: 90000, type: "FT", dept: "Sales" },
  { role: "AI/ML Engineer (Contractor)", fte: 0.5, rate: 55 * 1040, type: "Contract", dept: "Engineering" },
  { role: "Operations Coordinator", fte: 1, rate: 65000, type: "FT", dept: "Operations" },
];

const MILESTONES = [
  { name: "6-printer farm operational", date: "Jan 2026", status: "complete" },
  { name: "50-unit pilot production run", date: "Feb 2026", status: "complete" },
  { name: "ORIN Standard GA launch", date: "Mar 2026", status: "active" },
  { name: "First OEM partner signed", date: "Apr 2026", status: "planned" },
  { name: "UR + Kinova validation complete", date: "May 2026", status: "planned" },
  { name: "ORIN Cloud Basic launch", date: "Jun 2026", status: "planned" },
  { name: "100 units/month capacity", date: "Sep 2026", status: "planned" },
  { name: "ORIN Pro & Lite launch", date: "Oct 2026", status: "planned" },
  { name: "Series A fundraise", date: "Q3 2027", status: "roadmap" },
];

const riskScore = (r: typeof RISKS[0]) => r.likelihood * r.impact;

const riskColor = (score: number) => {
  if (score >= 12) return "#f87171";
  if (score >= 6) return "#fbbf24";
  return "#4ade80";
};

const msIcon = (s: string) => {
  if (s === "complete") return <CheckCircle className="w-3.5 h-3.5 text-green-400" />;
  if (s === "active") return <Clock className="w-3.5 h-3.5 text-blue-400 pulse-dot" />;
  return <Circle className="w-3.5 h-3.5 text-gray-600" />;
};

export default function Risk() {
  const totalPayroll = STAFF.reduce((s, r) => s + r.rate * r.fte, 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-lg font-bold text-white">Risk & Operations</h1>
        <p className="text-xs text-gray-500 mt-0.5">Risk register · Staffing plan · Milestone tracker</p>
      </div>

      {/* Risk register */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-white">Risk Register</h2>
          <div className="flex items-center gap-3 text-[10px]">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400 inline-block" /> High (≥12)</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400 inline-block" /> Medium (6–11)</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400 inline-block" /> Low (&lt;6)</span>
          </div>
        </div>
        <div className="glass rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-white/[0.06] bg-white/[0.02]">
                  <th className="text-left text-gray-500 p-3 font-medium">ID</th>
                  <th className="text-left text-gray-500 p-3 font-medium">Category</th>
                  <th className="text-left text-gray-500 p-3 font-medium">Risk</th>
                  <th className="text-center text-gray-500 p-3 font-medium">L</th>
                  <th className="text-center text-gray-500 p-3 font-medium">I</th>
                  <th className="text-center text-gray-500 p-3 font-medium">Score</th>
                  <th className="text-left text-gray-500 p-3 font-medium">Mitigation</th>
                  <th className="text-left text-gray-500 p-3 font-medium">Owner</th>
                </tr>
              </thead>
              <tbody>
                {RISKS.sort((a, b) => riskScore(b) - riskScore(a)).map((risk, i) => {
                  const score = riskScore(risk);
                  const color = riskColor(score);
                  return (
                    <motion.tr
                      key={risk.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.04 }}
                      className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="p-3 font-mono text-gray-600">{risk.id}</td>
                      <td className="p-3">
                        <span className="text-[9px] bg-white/[0.05] text-gray-400 px-2 py-0.5 rounded">{risk.category}</span>
                      </td>
                      <td className="p-3 text-white font-medium max-w-[200px]">{risk.title}</td>
                      <td className="p-3 text-center text-gray-400">{risk.likelihood}</td>
                      <td className="p-3 text-center text-gray-400">{risk.impact}</td>
                      <td className="p-3 text-center">
                        <span
                          className="text-xs font-bold px-2 py-0.5 rounded"
                          style={{ color, backgroundColor: `${color}15` }}
                        >
                          {score}
                        </span>
                      </td>
                      <td className="p-3 text-gray-500 text-[10px] max-w-[280px]">{risk.mitigation}</td>
                      <td className="p-3 text-gray-400 text-[10px]">{risk.owner}</td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Staffing + Milestones */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Staffing plan */}
        <div className="glass rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white">Staffing Plan</h2>
            <span className="text-[10px] text-gray-500">Year 1 headcount</span>
          </div>
          <div className="space-y-2">
            {STAFF.map((s, i) => (
              <motion.div
                key={s.role}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3 p-2 rounded-lg bg-white/[0.02] border border-white/[0.04]"
              >
                <Users className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-white font-medium truncate">{s.role}</div>
                  <div className="text-[9px] text-gray-600">{s.dept}</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-xs font-mono text-white">
                    {s.rate === 0 ? "Equity" : `$${(s.rate * s.fte / 1000).toFixed(0)}K`}
                  </div>
                  <div className="text-[9px] text-gray-600">{s.fte} FTE · {s.type}</div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
            <span className="text-[10px] text-gray-500">Total Annual Payroll</span>
            <span className="text-sm font-bold text-white">${(totalPayroll / 1000).toFixed(0)}K</span>
          </div>
        </div>

        {/* Milestone tracker */}
        <div className="glass rounded-xl p-5">
          <h2 className="text-sm font-semibold text-white mb-4">Milestone Tracker</h2>
          <div className="relative">
            <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-white/[0.05]" />
            <div className="space-y-3">
              {MILESTONES.map((ms, i) => (
                <motion.div
                  key={ms.name}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-3 relative"
                >
                  <div className="w-8 h-8 rounded-full bg-[#080f20] border border-white/[0.08] flex items-center justify-center flex-shrink-0 relative z-10">
                    {msIcon(ms.status)}
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-white font-medium">{ms.name}</div>
                  </div>
                  <div className="text-[10px] font-mono text-gray-600 flex-shrink-0">{ms.date}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
