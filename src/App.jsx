import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

import Dashboard from "./Dashboard";
import Domains from "./Domains";
import Records from "./Records";
import DNSLookup from "./DNSLookup";
import DNSSEC from "./DNSSEC";
import Logs from "./Logs";

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-slate-950 text-white">
        <Sidebar />

        <div className="flex-1 min-w-0">
          <Navbar />

          <main className="p-7">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/domains" element={<Domains />} />
              <Route path="/records" element={<Records />} />
              <Route path="/lookup" element={<DNSLookup />} />
              <Route path="/dnssec" element={<DNSSEC />} />
              <Route path="/logs" element={<Logs />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;