import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

export default function Domains() {
  const [domains, setDomains] = useState([
    "example.test",
    "company.test"
  ]);

  const [domain, setDomain] = useState("");

  function addDomain() {
    const value = domain.trim().toLowerCase();

    if (!value || domains.includes(value)) return;

    setDomains([...domains, value]);
    setDomain("");
  }

  function deleteDomain(name) {
    setDomains(domains.filter(d => d !== name));
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        Domain Management
      </h1>

      <div className="flex gap-3 mb-6">
        <input
          value={domain}
          onChange={e => setDomain(e.target.value)}
          placeholder="Enter domain name"
          className="bg-slate-900 border border-slate-700 rounded-lg p-3 flex-1"
        />

        <button
          onClick={addDomain}
          className="bg-blue-600 px-5 rounded-lg flex gap-2 items-center"
        >
          <Plus size={18}/> Add Domain
        </button>
      </div>

      <div className="bg-slate-900 rounded-xl border border-slate-700 p-5">
        <h2 className="font-semibold mb-4">Domain List</h2>

        {domains.map(name => (
          <div
            key={name}
            className="flex justify-between items-center border-b border-slate-700 py-4"
          >
            <span>{name}</span>

            <button
              onClick={() => deleteDomain(name)}
              className="text-red-400"
              aria-label={`Delete ${name}`}
            >
              <Trash2 size={19}/>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}