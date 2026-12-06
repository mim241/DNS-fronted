import { useState } from "react";
import { Search } from "lucide-react";

export default function DNSLookup() {
  const [domain, setDomain] = useState("");
  const [type, setType] = useState("A");
  const [result, setResult] = useState(null);

  function lookup() {
    if (!domain.trim()) return;

    // Temporary demo result
    setResult({
      domain,
      type,
      value: type === "A" ? "192.168.56.20" : "DNS result pending"
    });
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-3">DNS Lookup</h1>

      <p className="text-slate-400 mb-6">
        Search domain and check DNS records.
      </p>

      <div className="bg-slate-900 p-6 rounded-xl border border-slate-700">

        <input
          value={domain}
          onChange={e => setDomain(e.target.value)}
          placeholder="Enter domain e.g. www.example.test"
          className="w-full p-3 rounded-lg bg-slate-800 mb-4"
        />

        <select
          value={type}
          onChange={e => setType(e.target.value)}
          className="w-full p-3 rounded-lg bg-slate-800 mb-4"
        >
          {["A", "AAAA", "CNAME", "MX", "NS", "TXT"].map(t => (
            <option key={t}>{t}</option>
          ))}
        </select>

        <button
          onClick={lookup}
          className="bg-blue-600 p-3 rounded-lg flex items-center gap-2"
        >
          <Search size={18}/> Search DNS
        </button>

        {result && (
          <div className="mt-6 border border-slate-700 p-4 rounded-lg">
            <h3 className="font-semibold">Lookup Result</h3>
            <p className="mt-3">Domain: {result.domain}</p>
            <p>Type: {result.type}</p>
            <p>Value: {result.value}</p>
            <p className="text-xs text-amber-400 mt-3">
              Demo data — connect the DNS API for real results.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}