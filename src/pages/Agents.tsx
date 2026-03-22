import { motion } from "framer-motion";
import { Bot, Zap, Shield, TrendingUp, Activity, Settings, ChevronRight } from "lucide-react";

const AGENTS = [
  {
    id: "grip-pilot",
    name: "GripPilot",
    role: "Motion Planning Agent",
    icon: Zap,
    color: "#3b82f6",
    capabilities: ["Real-time trajectory optimization", "Obstacle avoidance", "Force-torque feedback loop", "Multi-finger coordination"],
    approval: "Autonomous",
    latency: "< 5ms",
    model: "Custom ONNX",
    status: "Production",
  },
  {
    id: "orin-vision",
    name: "ORINVision",
    role: "Computer Vision Agent",
    icon: Activity,
    color: "#8b5cf6",
    capabilities: ["Object detection & classification", "6-DOF pose estimation", "Grasp point prediction", "Defect inspection"],
    approval: "Autonomous",
    latency: "< 20ms",
    model: "YOLOv8 + DepthAnything",
    status: "Production",
  },
  {
    id: "fleet-mind",
    name: "FleetMind",
    role: "Multi-Unit Orchestration",
    icon: Settings,
    color: "#22d3ee",
    capabilities: ["Fleet health monitoring", "Load balancing across units", "Predictive maintenance alerts", "OTA update coordination"],
    approval: "Human-in-loop",
    latency: "< 500ms",
    model: "GPT-4.1-mini",
    status: "Beta",
  },
  {
    id: "orin-doc",
    name: "ORINDoc",
    role: "Documentation & Compliance",
    icon: Shield,
    color: "#4ade80",
    capabilities: ["Auto-generate maintenance logs", "Regulatory compliance checks", "Incident report drafting", "Calibration certificate generation"],
    approval: "Human-in-loop",
    latency: "< 2s",
    model: "GPT-4.1-mini",
    status: "Beta",
  },
  {
    id: "sales-orin",
    name: "SalesORIN",
    role: "Sales Intelligence Agent",
    icon: TrendingUp,
    color: "#fbbf24",
    capabilities: ["Lead scoring & qualification", "Competitive analysis", "Proposal generation", "CRM data enrichment"],
    approval: "Human-in-loop",
    latency: "< 3s",
    model: "GPT-4.1",
    status: "Roadmap",
  },
  {
    id: "orin-ops",
    name: "ORINOps",
    role: "Operations Command Center",
    icon: Bot,
    color: "#f87171",
    capabilities: ["Cross-agent orchestration", "Anomaly detection", "SLA monitoring", "Escalation routing"],
    approval: "Autonomous",
    latency: "< 100ms",
    model: "Custom + GPT-4.1",
    status: "Roadmap",
  },
];

const ORCHESTRATION_FLOWS = [
  {
    name: "Grasp Execution Flow",
    steps: ["ORINVision detects object", "GripPilot plans trajectory", "Motion executed", "Force feedback validates"],
    latency: "< 25ms end-to-end",
    color: "#3b82f6",
  },
  {
    name: "Maintenance Alert Flow",
    steps: ["FleetMind detects anomaly", "ORINOps evaluates severity", "ORINDoc drafts report", "Human reviews & approves"],
    latency: "< 30s end-to-end",
    color: "#8b5cf6",
  },
  {
    name: "New Lead Flow",
    steps: ["SalesORIN scores inbound lead", "Proposal auto-generated", "Human reviews & sends", "CRM updated"],
    latency: "< 5min end-to-end",
    color: "#fbbf24",
  },
];

const ROI_MODEL = [
  { metric: "Labor hours saved / unit / yr", value: "480 hrs", color: "#4ade80" },
  { metric: "Labor cost saved @ $32/hr", value: "$15,360", color: "#4ade80" },
  { metric: "Defect reduction (est.)", value: "62%", color: "#3b82f6" },
  { metric: "Downtime reduction (est.)", value: "38%", color: "#8b5cf6" },
  { metric: "Payback period (base case)", value: "9.7 months", color: "#fbbf24" },
  { metric: "5-yr NPV per unit @ 10% disc.", value: "$48,200", color: "#22d3ee" },
];

const statusColor: Record<string, string> = {
  Production: "text-green-400 bg-green-500/10 border-green-500/20",
  Beta: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  Roadmap: "text-gray-400 bg-gray-500/10 border-gray-500/20",
};

export default function Agents() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-lg font-bold text-white">AI Agent Registry</h1>
        <p className="text-xs text-gray-500 mt-0.5">6 planned agents · Orchestration flows · ROI model</p>
      </div>

      {/* Agent cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {AGENTS.map((agent, i) => (
          <motion.div
            key={agent.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="glass rounded-xl p-5 border border-white/[0.08] hover:border-white/[0.14] transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${agent.color}20` }}>
                  <agent.icon className="w-4.5 h-4.5" style={{ color: agent.color }} />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">{agent.name}</div>
                  <div className="text-[10px] text-gray-500">{agent.role}</div>
                </div>
              </div>
              <span className={`text-[9px] px-2 py-0.5 rounded-full border ${statusColor[agent.status]}`}>
                {agent.status}
              </span>
            </div>

            <ul className="space-y-1 mb-3">
              {agent.capabilities.map(cap => (
                <li key={cap} className="flex items-center gap-1.5 text-[10px] text-gray-400">
                  <ChevronRight className="w-2.5 h-2.5 flex-shrink-0" style={{ color: agent.color }} />
                  {cap}
                </li>
              ))}
            </ul>

            <div className="pt-3 border-t border-white/[0.05] grid grid-cols-3 gap-2">
              <div>
                <div className="text-[9px] text-gray-600">Approval</div>
                <div className="text-[10px] text-white font-medium">{agent.approval}</div>
              </div>
              <div>
                <div className="text-[9px] text-gray-600">Latency</div>
                <div className="text-[10px] text-white font-mono">{agent.latency}</div>
              </div>
              <div>
                <div className="text-[9px] text-gray-600">Model</div>
                <div className="text-[10px] text-white font-mono truncate">{agent.model}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Orchestration flows */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-3">Orchestration Flows</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ORCHESTRATION_FLOWS.map((flow, i) => (
            <motion.div
              key={flow.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl p-4"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: flow.color }} />
                <span className="text-xs font-semibold text-white">{flow.name}</span>
              </div>
              <div className="space-y-2">
                {flow.steps.map((step, j) => (
                  <div key={step} className="flex items-start gap-2">
                    <div
                      className="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold flex-shrink-0 mt-0.5"
                      style={{ backgroundColor: `${flow.color}20`, color: flow.color }}
                    >
                      {j + 1}
                    </div>
                    <span className="text-[10px] text-gray-400">{step}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 pt-2 border-t border-white/[0.05]">
                <span className="text-[9px] font-mono" style={{ color: flow.color }}>{flow.latency}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ROI model */}
      <div className="glass rounded-xl p-5">
        <h2 className="text-sm font-semibold text-white mb-4">AI-Driven ROI Model</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {ROI_MODEL.map((item, i) => (
            <motion.div
              key={item.metric}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.07 }}
              className="bg-white/[0.03] rounded-xl p-3 text-center border border-white/[0.05]"
            >
              <div className="text-base font-bold mb-1" style={{ color: item.color }}>{item.value}</div>
              <div className="text-[9px] text-gray-500 leading-tight">{item.metric}</div>
            </motion.div>
          ))}
        </div>
        <div className="mt-4 pt-3 border-t border-white/5 text-[10px] text-gray-500">
          ROI estimates based on base case production scenario. Labor savings assume 2 operators per 8-unit cell at $32/hr. Defect and downtime reductions based on comparable robotic hand deployments in light manufacturing.
        </div>
      </div>
    </div>
  );
}
