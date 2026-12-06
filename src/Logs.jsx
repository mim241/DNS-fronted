const logs = [
  {
    domain: "www.example.test",
    type: "A",
    status: "Success",
    time: "09:30 AM"
  },
  {
    domain: "mail.example.test",
    type: "MX",
    status: "Success",
    time: "09:35 AM"
  },
  {
    domain: "unknown.test",
    type: "A",
    status: "Failed",
    time: "09:40 AM"
  }
];

export default function Logs() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">DNS Query Logs</h1>

      <div className="bg-slate-900 rounded-xl border border-slate-700 p-5 overflow-x-auto">

        <table className="w-full text-left">
          <thead>
            <tr className="text-slate-400 border-b border-slate-700">
              <th className="p-3">Domain</th>
              <th className="p-3">Type</th>
              <th className="p-3">Status</th>
              <th className="p-3">Time</th>
            </tr>
          </thead>

          <tbody>
            {logs.map((log, i) => (
              <tr key={i} className="border-b border-slate-800">
                <td className="p-3">{log.domain}</td>
                <td className="p-3">{log.type}</td>
                <td className={`p-3 ${
                  log.status === "Success"
                    ? "text-green-400"
                    : "text-red-400"
                }`}>
                  {log.status}
                </td>
                <td className="p-3">{log.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}