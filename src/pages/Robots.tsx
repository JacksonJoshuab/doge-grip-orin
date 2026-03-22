import { motion } from "framer-motion";
import { Cpu, CheckCircle, AlertCircle, Clock } from "lucide-react";

const ROBOT_FAMILIES = [
  {
    family: "Universal Robots (UR)",
    models: ["UR3e", "UR5e", "UR10e", "UR16e", "UR20"],
    confidence: 95,
    aspUplift: 400,
    interface: "URCap + TCP/IP",
    payload: "3–20 kg",
    color: "#3b82f6",
    status: "validated",
    notes: "Native URCap plugin. Tool flange adapter included. Force/torque passthrough via UR e-Series.",
  },
  {
    family: "FANUC Collaborative",
    models: ["CR-4iA", "CR-7iA", "CR-14iA", "CR-35iA"],
    confidence: 88,
    aspUplift: 500,
    interface: "FANUC R-30iB / EtherNet/IP",
    payload: "4–35 kg",
    color: "#8b5cf6",
    status: "validated",
    notes: "EtherNet/IP I/O module. Requires FANUC HandlingTool option. Green-mode power compatible.",
  },
  {
    family: "ABB GoFa / YuMi",
    models: ["GoFa CRB 15000", "YuMi IRB 14000", "IRB 1300"],
    confidence: 82,
    aspUplift: 450,
    interface: "ABB OmniCore / RAPID",
    payload: "5–14 kg",
    color: "#22d3ee",
    status: "in-progress",
    notes: "RAPID macro library in development. YuMi dual-arm configuration requires custom wrist plate.",
  },
  {
    family: "Doosan Robotics",
    models: ["A0509", "A0912", "M1013", "M1509", "H2017"],
    confidence: 79,
    aspUplift: 380,
    interface: "Doosan DRL / ROS2",
    payload: "5–20 kg",
    color: "#4ade80",
    status: "in-progress",
    notes: "ROS2 driver available. DRL script integration in beta. Strong Korean market opportunity.",
  },
  {
    family: "Kinova Gen3 / JACO",
    models: ["Gen3 6-DOF", "Gen3 7-DOF", "Gen3 Ultra Lightweight"],
    confidence: 91,
    aspUplift: 350,
    interface: "Kortex API / ROS2",
    payload: "2–4 kg",
    color: "#fbbf24",
    status: "validated",
    notes: "Kortex API native integration. Lightweight design ideal for mobile robot platforms and research.",
  },
];

const CELL_LAYOUTS = [
  {
    name: "Tabletop Assembly Cell",
    robots: 1,
    footprint: "1.2m × 0.8m",
    throughput: "120 parts/hr",
    desc: "Single UR5e + ORIN hand, vision system, conveyor in-feed. Ideal for SME electronics assembly.",
    color: "#3b82f6",
  },
  {
    name: "Dual-Arm Inspection Cell",
    robots: 2,
    footprint: "2.0m × 1.5m",
    throughput: "200 parts/hr",
    desc: "Two ABB YuMi arms with ORIN hands. 6-axis force sensing for delicate component inspection.",
    color: "#8b5cf6",
  },
  {
    name: "Mobile Manipulation Cell",
    robots: 1,
    footprint: "AMR platform",
    throughput: "Variable",
    desc: "Kinova Gen3 mounted on AMR. ORIN hand enables autonomous pick-and-place across facility.",
    color: "#22d3ee",
  },
  {
    name: "High-Throughput Palletizing",
    robots: 2,
    footprint: "4.0m × 3.0m",
    throughput: "600 cycles/hr",
    desc: "Dual FANUC CR-35iA with ORIN hands. Heavy payload palletizing with adaptive grip.",
    color: "#4ade80",
  },
  {
    name: "Research / Education Cell",
    robots: 1,
    footprint: "0.8m × 0.6m",
    throughput: "N/A",
    desc: "Doosan A0509 + ORIN Dev Kit. ROS2 workspace, simulation bridge, student API access.",
    color: "#fbbf24",
  },
];

const statusIcon = (s: string) => {
  if (s === "validated") return <CheckCircle className="w-3.5 h-3.5 text-green-400" />;
  if (s === "in-progress") return <Clock className="w-3.5 h-3.5 text-amber-400" />;
  return <AlertCircle className="w-3.5 h-3.5 text-red-400" />;
};

const statusLabel = (s: string) => {
  if (s === "validated") return { text: "Validated", color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20" };
  if (s === "in-progress") return { text: "In Progress", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" };
  return { text: "Planned", color: "text-gray-400", bg: "bg-gray-500/10", border: "border-gray-500/20" };
};

export default function Robots() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-lg font-bold text-white">Robot Compatibility</h1>
        <p className="text-xs text-gray-500 mt-0.5">5 robot families · Confidence scores · ASP uplift · Cell layouts</p>
      </div>

      {/* Robot families */}
      <div className="space-y-4">
        {ROBOT_FAMILIES.map((rf, i) => {
          const sl = statusLabel(rf.status);
          return (
            <motion.div
              key={rf.family}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-xl p-5"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${rf.color}20` }}>
                  <Cpu className="w-5 h-5" style={{ color: rf.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-sm font-bold text-white">{rf.family}</span>
                    <span className={`text-[9px] px-2 py-0.5 rounded-full border ${sl.bg} ${sl.border} ${sl.color} flex items-center gap-1`}>
                      {statusIcon(rf.status)}
                      {sl.text}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {rf.models.map(m => (
                      <span key={m} className="text-[10px] bg-white/[0.05] text-gray-400 px-2 py-0.5 rounded font-mono">{m}</span>
                    ))}
                  </div>
                  <p className="text-[10px] text-gray-500 mt-2">{rf.notes}</p>
                </div>
                <div className="flex-shrink-0 text-right space-y-2">
                  <div>
                    <div className="text-xs font-bold text-white">{rf.confidence}%</div>
                    <div className="text-[9px] text-gray-600">Confidence</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-green-400">+${rf.aspUplift}</div>
                    <div className="text-[9px] text-gray-600">ASP Uplift</div>
                  </div>
                </div>
              </div>

              {/* Confidence bar */}
              <div className="mt-3 flex items-center gap-3">
                <div className="text-[9px] text-gray-600 w-20 flex-shrink-0">{rf.interface}</div>
                <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: rf.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${rf.confidence}%` }}
                    transition={{ duration: 0.8, delay: i * 0.08 }}
                  />
                </div>
                <div className="text-[9px] text-gray-600 w-16 flex-shrink-0 text-right">{rf.payload} payload</div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Cell layouts */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-3">Standardized Cell Layouts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CELL_LAYOUTS.map((cell, i) => (
            <motion.div
              key={cell.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="glass rounded-xl p-4 border border-white/[0.08] hover:border-white/[0.14] transition-all"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cell.color }} />
                <span className="text-xs font-semibold text-white">{cell.name}</span>
              </div>
              <p className="text-[10px] text-gray-500 mb-3">{cell.desc}</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Robots", value: cell.robots },
                  { label: "Footprint", value: cell.footprint },
                  { label: "Throughput", value: cell.throughput },
                ].map(stat => (
                  <div key={stat.label} className="bg-white/[0.03] rounded-lg p-2 text-center">
                    <div className="text-xs font-semibold text-white">{stat.value}</div>
                    <div className="text-[9px] text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Summary table */}
      <div className="glass rounded-xl p-5">
        <h2 className="text-sm font-semibold text-white mb-4">Compatibility Matrix Summary</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-gray-500 pb-2 font-medium">Robot Family</th>
                <th className="text-center text-gray-500 pb-2 font-medium">Status</th>
                <th className="text-center text-gray-500 pb-2 font-medium">Confidence</th>
                <th className="text-right text-gray-500 pb-2 font-medium">ASP Uplift</th>
                <th className="text-right text-gray-500 pb-2 font-medium">Interface</th>
              </tr>
            </thead>
            <tbody>
              {ROBOT_FAMILIES.map(rf => {
                const sl = statusLabel(rf.status);
                return (
                  <tr key={rf.family} className="border-b border-white/[0.03]">
                    <td className="py-2.5 text-white font-medium">{rf.family}</td>
                    <td className="py-2.5 text-center">
                      <span className={`text-[9px] px-2 py-0.5 rounded-full ${sl.bg} ${sl.color} border ${sl.border}`}>{sl.text}</span>
                    </td>
                    <td className="py-2.5 text-center">
                      <span className="font-mono" style={{ color: rf.color }}>{rf.confidence}%</span>
                    </td>
                    <td className="py-2.5 text-right text-green-400 font-semibold">+${rf.aspUplift}</td>
                    <td className="py-2.5 text-right text-gray-500 font-mono text-[10px]">{rf.interface}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
