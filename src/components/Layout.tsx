import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  LayoutDashboard, TrendingUp, Globe, Bot, Map, AlertTriangle,
  Cpu, Menu, X, Zap
} from "lucide-react";

const NAV = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard", desc: "Overview & KPIs" },
  { to: "/financial", icon: TrendingUp, label: "Financial Model", desc: "P&L, scenarios, cash" },
  { to: "/oem", icon: Globe, label: "OEM Ecosystem", desc: "Bundles & partners" },
  { to: "/robots", icon: Cpu, label: "Robot Compat.", desc: "5 robot families" },
  { to: "/agents", icon: Bot, label: "AI Agents", desc: "Registry & ROI" },
  { to: "/roadmap", icon: Map, label: "Roadmap", desc: "SKUs & release waves" },
  { to: "/risk", icon: AlertTriangle, label: "Risk & Ops", desc: "Heatmap & staffing" },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex h-full bg-[#050a18]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:relative z-30 flex flex-col h-full w-60 bg-[#080f20] border-r border-white/[0.06] transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-white/[0.06]">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-white tracking-wider uppercase">DOGE-GRIP</div>
            <div className="text-[10px] text-blue-400 font-mono">ORIN™ · v63</div>
          </div>
          <button
            className="ml-auto lg:hidden text-gray-500 hover:text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-0.5">
          <div className="px-2 pb-2">
            <span className="text-[9px] font-semibold text-gray-600 uppercase tracking-widest">Business Intelligence</span>
          </div>
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all group
                ${isActive
                  ? "bg-blue-500/10 border border-blue-500/20 text-blue-300"
                  : "text-gray-400 hover:text-white hover:bg-white/[0.04] border border-transparent"}`
              }
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-medium truncate">{item.label}</div>
                <div className="text-[9px] text-gray-600 truncate">{item.desc}</div>
              </div>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-white/[0.06]">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot" />
            <span className="text-[10px] text-gray-500">Base Case · Live</span>
            <span className="ml-auto text-[9px] font-mono text-gray-700">v63-fixed</span>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.06] bg-[#080f20]/80 backdrop-blur-sm flex-shrink-0">
          <button
            className="lg:hidden text-gray-400 hover:text-white"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="text-xs text-gray-500 hidden sm:block">
            {NAV.find(n => n.to === location.pathname)?.label ?? "DOGE-GRIP ORIN™"}
          </div>
          <div className="ml-auto flex items-center gap-3">
            <span className="text-[10px] text-gray-600 font-mono hidden md:block">NVIDIA Jetson Orin Nano Super</span>
            <span className="text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-full font-mono">v63</span>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
