import { Server, Globe, Database, Activity } from "lucide-react";

const stats = [
  {
    title: "DNS Server",
    value: "Running",
    icon: Server,
    color: "text-green-400"
  },
  {
    title: "Total Domains",
    value: "5",
    icon: Globe,
    color: "text-blue-400"
  },
  {
    title: "DNS Records",
    value: "24",
    icon: Database,
    color: "text-purple-400"
  },
  {
    title: "Total Queries",
    value: "128",
    icon: Activity,
    color: "text-orange-400"
  }
];

export default function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Dashboard</h1>

      <p className="text-slate-400 mb-7">
        Welcome to DNS Server Management System
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map(({ title, value, icon: Icon, color }) => (
          <div
            key={title}
            className="bg-slate-900 border border-slate-700 p-6 rounded-xl"
          >
            <Icon className={color} size={28} />

            <p className="text-slate-400 mt-4">{title}</p>

            <h2 className="text-2xl font-bold mt-2">{value}</h2>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-slate-900 border border-slate-700 rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">
          DNS Server Information
        </h2>

        <p className="text-slate-400">Server: BIND9</p>

        <p className="text-slate-400 mt-2">Domain: example.test</p>

        <p className="text-slate-400 mt-2">Status: Running</p>
      </div>
    </div>
  );
}