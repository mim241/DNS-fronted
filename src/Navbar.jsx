import { Bell, User } from "lucide-react";

export default function Navbar() {
  return (
    <header className="h-16 border-b border-slate-700 bg-slate-900 text-white flex items-center justify-between px-7">
      <h2 className="font-semibold">DNS Server Administration</h2>

      <div className="flex items-center gap-4">
        <Bell size={20} className="text-slate-300 hover:text-white cursor-pointer" />
        <div className="flex items-center gap-2">
          <User size={20} />
          <span className="text-sm">Admin</span>
        </div>
      </div>
    </header>
  );
}