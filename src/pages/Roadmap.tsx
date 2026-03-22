import { motion } from "framer-motion";
import { CheckCircle, Clock, Circle, Package } from "lucide-react";

const SKUS = [
  {
    sku: "ORIN-STD",
    name: "ORIN Standard",
    asp: 1249,
    status: "GA",
    color: "#3b82f6",
    desc: "5-finger robotic hand, Jetson Orin Nano Super, in-house printed shell, ORIN SDK",
    target: "General automation, research, education",
  },
  {
    sku: "ORIN-PRO",
    name: "ORIN Pro",
    asp: 1899,
    status: "Q2 2026",
    color: "#8b5cf6",
    desc: "Enhanced actuators, force/torque sensor array, IP54 rating, ORIN Cloud Pro included",
    target: "Industrial automation, OEM integration",
  },
  {
    sku: "ORIN-MED",
    name: "ORIN Medical",
    asp: 3499,
    status: "Q4 2026",
    color: "#22d3ee",
    desc: "FDA 510(k) pathway, sterile housing, EMR integration, HIPAA-compliant telemetry",
    target: "Clinical automation, surgical assist",
  },
  {
    sku: "ORIN-LITE",
    name: "ORIN Lite",
    asp: 799,
    status: "Q3 2026",
    color: "#4ade80",
    desc: "3-finger configuration, Jetson Orin Nano, lightweight 180g, drone/mobile robot payload",
    target: "UAV payloads, mobile manipulation",
  },
  {
    sku: "ORIN-ENT",
    name: "ORIN Enterprise",
    asp: 4999,
    status: "Q1 2027",
    color: "#fbbf24",
    desc: "Custom finger geometry, dedicated CSM, SLA 99.9%, on-premise AI inference, NDA roadmap",
    target: "Fortune 500 manufacturing, defense",
  },
];

const WAVES = [
  {
    wave: "Wave 1",
    label: "Foundation",
    period: "Q1–Q2 2026",
    color: "#3b82f6",
    status: "active",
    items: [
      "ORIN Standard GA launch",
      "ORIN SDK v1.0 (ROS2, Python, REST)",
      "UR + Kinova robot validation",
      "ORIN Cloud Basic launch",
      "6-printer Bambu farm operational",
      "First 50-unit production run",
    ],
  },
  {
    wave: "Wave 2",
    label: "Expansion",
    period: "Q3–Q4 2026",
    color: "#8b5cf6",
    status: "planned",
    items: [
      "ORIN Pro & ORIN Lite launch",
      "FANUC + ABB robot validation",
      "OEM partner program launch",
      "ORIN Cloud Pro & Enterprise tiers",
      "GripPilot + ORINVision agents GA",
      "100 units/month capacity",
    ],
  },
  {
    wave: "Wave 3",
    label: "Verticals",
    period: "Q1–Q2 2027",
    color: "#22d3ee",
    status: "planned",
    items: [
      "ORIN Medical FDA submission",
      "Clinical bundle launch",
      "FleetMind + ORINDoc agents GA",
      "Doosan + additional robot families",
      "International distribution partners",
      "200 units/month capacity",
    ],
  },
  {
    wave: "Wave 4",
    label: "Scale",
    period: "Q3–Q4 2027",
    color: "#4ade80",
    status: "roadmap",
    items: [
      "ORIN Enterprise launch",
      "Contract manufacturing transition",
      "SalesORIN + ORINOps agents GA",
      "Series A fundraise target",
      "500 units/month capacity",
      "International regulatory approvals",
    ],
  },
];

const NPI_GATES = [
  { gate: "G0", name: "Concept Approval", status: "complete", desc: "Business case, market sizing, IP assessment" },
  { gate: "G1", name: "Design Freeze", status: "complete", desc: "CAD finalized, BOM locked, supplier qualified" },
  { gate: "G2", name: "Prototype Validation", status: "complete", desc: "EVT complete, functional spec met, safety review" },
  { gate: "G3", name: "Pilot Production", status: "active", desc: "DVT complete, 50-unit pilot run, yield ≥ 95%" },
  { gate: "G4", name: "GA Launch", status: "planned", desc: "PVT complete, supply chain ready, channel enabled" },
  { gate: "G5", name: "Scale Ramp", status: "planned", desc: "100+ units/mo, cost targets met, quality certified" },
];

const gateIcon = (s: string) => {
  if (s === "complete") return <CheckCircle className="w-4 h-4 text-green-400" />;
  if (s === "active") return <Clock className="w-4 h-4 text-blue-400 pulse-dot" />;
  return <Circle className="w-4 h-4 text-gray-600" />;
};

const waveStatusStyle: Record<string, string> = {
  active: "text-green-400 bg-green-500/10 border-green-500/20",
  planned: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  roadmap: "text-gray-400 bg-gray-500/10 border-gray-500/20",
};

export default function Roadmap() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-lg font-bold text-white">Product Roadmap</h1>
        <p className="text-xs text-gray-500 mt-0.5">5-SKU portfolio · 4 release waves · NPI readiness gates</p>
      </div>

      {/* SKU portfolio */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-3">SKU Portfolio</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKUS.map((sku, i) => (
            <motion.div
              key={sku.sku}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="glass rounded-xl p-5 border border-white/[0.08] hover:border-white/[0.14] transition-all"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="text-xs font-mono text-gray-600">{sku.sku}</div>
                  <div className="text-sm font-bold text-white">{sku.name}</div>
                </div>
                <div className="text-right">
                  <div className="text-base font-bold" style={{ color: sku.color }}>${sku.asp.toLocaleString()}</div>
                  <div
                    className="text-[9px] px-2 py-0.5 rounded-full mt-1 inline-block"
                    style={{ backgroundColor: `${sku.color}20`, color: sku.color, border: `1px solid ${sku.color}30` }}
                  >
                    {sku.status}
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-gray-500 mb-2">{sku.desc}</p>
              <div className="text-[10px] text-gray-600 flex items-center gap-1">
                <Package className="w-3 h-3" />
                {sku.target}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Release waves */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-3">Release Waves</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {WAVES.map((wave, i) => (
            <motion.div
              key={wave.wave}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-xl p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="text-[10px] font-mono text-gray-600">{wave.wave}</div>
                  <div className="text-xs font-bold text-white">{wave.label}</div>
                </div>
                <span className={`text-[9px] px-2 py-0.5 rounded-full border ${waveStatusStyle[wave.status]}`}>
                  {wave.status}
                </span>
              </div>
              <div className="text-[10px] text-gray-500 mb-3 font-mono">{wave.period}</div>
              <ul className="space-y-1.5">
                {wave.items.map((item, j) => (
                  <li key={item} className="flex items-start gap-1.5 text-[10px] text-gray-400">
                    <div
                      className="w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0"
                      style={{ backgroundColor: wave.status === "active" && j < 3 ? wave.color : "#374151" }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* NPI gates */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-3">NPI Readiness Gates</h2>
        <div className="glass rounded-xl p-5">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-5 top-4 bottom-4 w-0.5 bg-white/[0.06]" />
            <div className="space-y-4">
              {NPI_GATES.map((gate, i) => (
                <motion.div
                  key={gate.gate}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="flex items-start gap-4 relative"
                >
                  <div className="w-10 h-10 rounded-full bg-[#080f20] border border-white/[0.08] flex items-center justify-center flex-shrink-0 relative z-10">
                    {gateIcon(gate.status)}
                  </div>
                  <div className="flex-1 pt-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-gray-600">{gate.gate}</span>
                      <span className="text-xs font-semibold text-white">{gate.name}</span>
                    </div>
                    <p className="text-[10px] text-gray-500 mt-0.5">{gate.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
