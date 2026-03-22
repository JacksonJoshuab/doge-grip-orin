import { motion } from "framer-motion";
import { Package, Star, ChevronRight, Zap } from "lucide-react";

const BUNDLES = [
  {
    id: "XAutoLab",
    name: "XAutoLab Bundle",
    vertical: "Laboratory Automation",
    asp: 2499,
    margin: 62,
    color: "#3b82f6",
    features: ["Pipette grip adapter", "Sample carousel integration", "LIMS API connector", "Sterile housing option"],
    status: "Available",
  },
  {
    id: "EkoClinical",
    name: "Eko Clinical Bundle",
    vertical: "Clinical / Medical",
    asp: 3499,
    margin: 68,
    color: "#8b5cf6",
    features: ["FDA 510(k) pathway", "Sterile single-use tips", "EMR integration", "HIPAA-compliant telemetry"],
    status: "In Development",
  },
  {
    id: "Fabrication",
    name: "Fabrication Bundle",
    vertical: "Light Manufacturing",
    asp: 1899,
    margin: 55,
    color: "#22d3ee",
    features: ["Torque-limited grip", "Vision-guided placement", "PLC/SCADA bridge", "Tool-change adapter"],
    status: "Available",
  },
  {
    id: "FieldOps",
    name: "Field Ops Bundle",
    vertical: "Field Operations",
    asp: 2199,
    margin: 58,
    color: "#4ade80",
    features: ["IP67 weatherproof shell", "Satellite telemetry", "Offline AI inference", "Ruggedized cabling"],
    status: "Available",
  },
  {
    id: "DroneDock",
    name: "Drone Dock Bundle",
    vertical: "UAV / Drone Payload",
    asp: 2799,
    margin: 64,
    color: "#fbbf24",
    features: ["Sub-200g weight target", "Magnetic quick-release", "MAVLink integration", "Vibration-dampened mount"],
    status: "Roadmap Q3",
  },
  {
    id: "OpenPnP",
    name: "OpenPnP Bundle",
    vertical: "PCB Pick-and-Place",
    asp: 1699,
    margin: 52,
    color: "#f87171",
    features: ["0402 component grip", "OpenPnP driver", "Vacuum nozzle adapter", "Vision fiducial support"],
    status: "Available",
  },
];

const ADJACENCY = [
  { name: "ORIN Wrist Mount", price: 299, desc: "Universal robot wrist adapter plate" },
  { name: "ORIN Calibration Kit", price: 149, desc: "Precision calibration jig + software" },
  { name: "ORIN Finger Set ×5", price: 199, desc: "Replacement actuated finger modules" },
  { name: "ORIN Sensor Pack", price: 249, desc: "Force/torque + tactile sensor upgrade" },
  { name: "ORIN Dev Kit", price: 399, desc: "SDK, simulator, ROS2 workspace" },
  { name: "ORIN Cloud Starter", price: 49, desc: "12-month cloud telemetry subscription" },
];

const PARTNER_TIERS = [
  { tier: "Authorized", discount: "10%", minUnits: 5, support: "Email", color: "#4b5563" },
  { tier: "Silver", discount: "18%", minUnits: 25, support: "Priority Email", color: "#94a3b8" },
  { tier: "Gold", discount: "25%", minUnits: 100, support: "Dedicated CSM", color: "#fbbf24" },
  { tier: "Platinum", discount: "32%", minUnits: 500, support: "24/7 + NDA roadmap", color: "#a78bfa" },
];

export default function OEM() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-lg font-bold text-white">OEM Ecosystem</h1>
        <p className="text-xs text-gray-500 mt-0.5">White-label bundles · Adjacency products · Partner program tiers</p>
      </div>

      {/* Bundle cards */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-3">White-Label Bundle Catalog</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {BUNDLES.map((b, i) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="glass rounded-xl p-5 hover:bg-white/[0.07] transition-all border border-white/[0.08] hover:border-white/[0.14]"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="text-xs font-bold text-white">{b.name}</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">{b.vertical}</div>
                </div>
                <span
                  className="text-[9px] px-2 py-0.5 rounded-full font-medium"
                  style={{ backgroundColor: `${b.color}20`, color: b.color, border: `1px solid ${b.color}30` }}
                >
                  {b.status}
                </span>
              </div>

              <div className="flex items-center gap-4 mb-3">
                <div>
                  <div className="text-base font-bold text-white">${b.asp.toLocaleString()}</div>
                  <div className="text-[9px] text-gray-600">ASP</div>
                </div>
                <div>
                  <div className="text-base font-bold" style={{ color: b.color }}>{b.margin}%</div>
                  <div className="text-[9px] text-gray-600">Margin</div>
                </div>
              </div>

              <div className="h-1 bg-white/5 rounded-full overflow-hidden mb-3">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: b.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${b.margin}%` }}
                  transition={{ duration: 0.8, delay: i * 0.07 }}
                />
              </div>

              <ul className="space-y-1">
                {b.features.map(f => (
                  <li key={f} className="flex items-center gap-1.5 text-[10px] text-gray-400">
                    <ChevronRight className="w-2.5 h-2.5 flex-shrink-0" style={{ color: b.color }} />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Adjacency products */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-3">Adjacency Products & Accessories</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {ADJACENCY.map((a, i) => (
            <motion.div
              key={a.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-4 text-center hover:bg-white/[0.07] transition-all border border-white/[0.08]"
            >
              <Package className="w-5 h-5 text-blue-400 mx-auto mb-2" />
              <div className="text-xs font-semibold text-white mb-1">{a.name}</div>
              <div className="text-[10px] text-gray-500 mb-2">{a.desc}</div>
              <div className="text-sm font-bold text-green-400">{a.price === 49 ? `$${a.price}/mo` : `$${a.price}`}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Partner tiers */}
      <div>
        <h2 className="text-sm font-semibold text-white mb-3">Partner Program Tiers</h2>
        <div className="glass rounded-xl overflow-hidden">
          <div className="grid grid-cols-4 gap-0">
            {PARTNER_TIERS.map((tier, i) => (
              <motion.div
                key={tier.tier}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`p-5 ${i < 3 ? "border-r border-white/[0.06]" : ""}`}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Star className="w-4 h-4" style={{ color: tier.color }} />
                  <span className="text-sm font-bold text-white">{tier.tier}</span>
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="text-xl font-bold" style={{ color: tier.color }}>{tier.discount}</div>
                    <div className="text-[9px] text-gray-600 uppercase tracking-wide">Discount</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">{tier.minUnits}+ units</div>
                    <div className="text-[9px] text-gray-600">Annual minimum</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-400">{tier.support}</div>
                    <div className="text-[9px] text-gray-600">Support level</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* OEM value prop */}
      <div className="glass rounded-xl p-5">
        <div className="flex items-center gap-3 mb-3">
          <Zap className="w-5 h-5 text-blue-400" />
          <h2 className="text-sm font-semibold text-white">OEM Value Proposition</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-400">
          <div className="p-3 bg-white/[0.03] rounded-lg border border-white/[0.05]">
            <div className="text-white font-semibold mb-1">Rapid Customization</div>
            3D-printed shell enables 2-week custom housing turnaround. Finger geometry configurable per vertical. Full brand white-labeling available at Silver tier and above.
          </div>
          <div className="p-3 bg-white/[0.03] rounded-lg border border-white/[0.05]">
            <div className="text-white font-semibold mb-1">Software Ecosystem</div>
            ORIN SDK with ROS2, Python, and REST APIs. Pre-built connectors for major robot platforms. OTA firmware updates via ORIN Cloud. Custom AI agent deployment.
          </div>
          <div className="p-3 bg-white/[0.03] rounded-lg border border-white/[0.05]">
            <div className="text-white font-semibold mb-1">Margin Architecture</div>
            OEM ASP uplift of 20–180% over direct channel. Co-marketing MDF available at Gold+. Revenue share on ORIN Cloud subscriptions for all partner tiers.
          </div>
        </div>
      </div>
    </div>
  );
}
