import { HiBell, HiMagnifyingGlass } from "react-icons/hi2";

export default function Header() {
  return (
    <header className="h-20 bg-slate-950 border-b border-slate-800 flex items-center justify-between px-8">
      <div className="relative">
        <HiMagnifyingGlass
          className="absolute left-3 top-3 text-slate-400"
          size={20}
        />

        <input
          type="text"
          placeholder="Search..."
          className="w-96 rounded-xl border border-slate-700 bg-slate-900 py-2 pl-10 pr-4 text-white outline-none focus:border-cyan-500"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative">
          <HiBell
            size={24}
            className="text-slate-400 hover:text-white"
          />

          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-500"></span>
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-600 font-bold">
            A
          </div>

          <div>
            <p className="font-semibold">Abirami</p>
            <p className="text-sm text-slate-400">AI Developer</p>
          </div>
        </div>
      </div>
    </header>
  );
}
