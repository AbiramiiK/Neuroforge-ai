import {
  HiHome,
  HiChatBubbleLeftRight,
  HiFolder,
  HiDocumentText,
  HiChartBar,
  HiCog6Tooth,
  HiCpuChip,
} from "react-icons/hi2";
import { NavLink } from "react-router-dom";

const menu = [
  { name: "Dashboard", icon: HiHome, path: "/" },
  { name: "Chat", icon: HiChatBubbleLeftRight, path: "/chat" },
  { name: "Agents", icon: HiCpuChip, path: "/agents" },
  { name: "Projects", icon: HiFolder, path: "/projects" },
  { name: "Documents", icon: HiDocumentText, path: "/documents" },
  { name: "Analytics", icon: HiChartBar, path: "/analytics" },
  { name: "Settings", icon: HiCog6Tooth, path: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-72 bg-slate-950 border-r border-slate-800 flex flex-col">

      <div className="p-6 border-b border-slate-800">
        <h1 className="text-2xl font-bold text-cyan-400">
          NeuroForge AI
        </h1>

        <p className="text-slate-400 text-sm mt-1">
          AI Development OS
        </p>
      </div>

      <nav className="flex-1 p-4 space-y-2">

        {menu.map((item) => {

          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                ${
                  isActive
                    ? "bg-cyan-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              <Icon size={22} />

              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">

        <div className="rounded-xl bg-slate-900 p-4">

          <h3 className="font-semibold">
            Ollama
          </h3>

          <p className="text-green-400 text-sm">
            ● Connected
          </p>

        </div>

      </div>

    </aside>
  );
}
