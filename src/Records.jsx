import { useState } from "react";

export default function Records() {
  const [records, setRecords] = useState([
    {
      name: "www",
      type: "A",
      value: "192.168.56.20"
    },
    {
      name: "mail",
      type: "A",
      value: "192.168.56.30"
    }
  ]);

  const [name, setName] = useState("");
  const [type, setType] = useState("A");
  const [value, setValue] = useState("");

  function addRecord() {
    if (!name.trim() || !value.trim()) return;

    setRecords([
      ...records,
      { name: name.trim(), type, value: value.trim() }
    ]);

    setName("");
    setValue("");
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">
        DNS Records
      </h1>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 mb-6">

        <div className="grid md:grid-cols-3 gap-3">

          <input
            placeholder="Record name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="bg-slate-800 p-3 rounded-lg"
          />

          <select
            value={type}
            onChange={e => setType(e.target.value)}
            className="bg-slate-800 p-3 rounded-lg"
          >
            {["A", "AAAA", "CNAME", "MX", "NS", "TXT"].map(t => (
              <option key={t}>{t}</option>
            ))}
          </select>

          <input
            placeholder="Record value"
            value={value}
            onChange={e => setValue(e.target.value)}
            className="bg-slate-800 p-3 rounded-lg"
          />

        </div>

        <button
          onClick={addRecord}
          className="bg-blue-600 px-5 py-3 rounded-lg mt-4"
        >
          Add Record
        </button>
      </div>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-slate-400 border-b border-slate-700">
              <th className="p-3">Name</th>
              <th className="p-3">Type</th>
              <th className="p-3">Value</th>
            </tr>
          </thead>

          <tbody>
            {records.map((record, i) => (
              <tr key={i} className="border-b border-slate-800">
                <td className="p-3">{record.name}</td>
                <td className="p-3">{record.type}</td>
                <td className="p-3">{record.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}