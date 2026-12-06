import { ShieldCheck, ShieldAlert } from "lucide-react";

export default function DNSSEC() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">DNSSEC Security</h1>

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <ShieldCheck className="text-green-400" size={35} />
          <div>
            <h2 className="font-bold text-xl">DNSSEC Overview</h2>
            <p className="text-slate-400 text-sm">DNS Security Extensions</p>
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex justify-between">
            <span>Domain</span>
            <span>example.test</span>
          </div>

          <div className="flex justify-between">
            <span>Key Signing Key</span>
            <span className="text-amber-400">Pending verification</span>
          </div>

          <div className="flex justify-between">
            <span>Zone Signing Key</span>
            <span className="text-amber-400">Pending verification</span>
          </div>

          <div className="flex justify-between">
            <span>Signature Validation</span>
            <ShieldAlert className="text-amber-400" />
          </div>
        </div>

        <p className="text-xs text-slate-400 mt-6">
          Status shown here is illustrative until connected to the DNSSEC
          backend API.
        </p>
      </div>
    </div>
  );
}