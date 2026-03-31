"use client";
import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ programName: "", outcomes: "", keyActivities: "", dataSources: "", reportingFrequency: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.programName || !form.outcomes) { setError("Please fill in required fields."); return; }
    setError(""); setLoading(true); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "program-kpi-dashboard", ...form }) });
      const data = await res.json();
      setResult(data.result || "No response generated.");
    } catch { setError("Failed to generate. Please try again."); }
    finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white p-6 flex flex-col items-center justify-center">
      <div className="w-full max-w-2xl space-y-6">
        <div style={{ borderLeft: "4px solid hsl(225deg, 70%, 55%)" }} className="pl-4">
          <h1 className="text-3xl font-bold">AI Program KPI Dashboard Builder</h1>
          <p className="text-gray-400 mt-1">Design a metrics framework and KPI dashboard for program monitoring and evaluation</p>
        </div>
        <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6 space-y-4">
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Program Name *</label>
            <input name="programName" value={form.programName} onChange={handleChange} placeholder="e.g. Youth Employment Pipeline" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition" />
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Program Outcomes / Goals *</label>
            <textarea name="outcomes" value={form.outcomes} onChange={handleChange} rows={3} placeholder="What outcomes is the program designed to achieve? (e.g. 80% job placement rate, $2 increase in hourly wages)" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition resize-none" />
          </div>
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Key Activities</label>
            <textarea name="keyActivities" value={form.keyActivities} onChange={handleChange} rows={2} placeholder="What are the main program activities? (e.g. skills training, job matching, mentoring, case management)" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition resize-none" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Data Sources</label>
              <textarea name="dataSources" value={form.dataSources} onChange={handleChange} rows={2} placeholder="Where does data come from? (e.g. CRM, surveys, partner agencies, attendance records)" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition resize-none" />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Reporting Frequency</label>
              <select name="reportingFrequency" value={form.reportingFrequency} onChange={handleChange} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-indigo-500 transition">
                <option value="">Select frequency...</option>
                <option>Weekly</option>
                <option>Monthly</option>
                <option>Quarterly</option>
                <option>Semi-Annually</option>
                <option>Annually</option>
              </select>
            </div>
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button onClick={handleSubmit} disabled={loading} style={{ background: "hsl(225deg, 70%, 55%)" }} className="w-full py-3 rounded-lg font-semibold text-white hover:opacity-90 transition disabled:opacity-50">
            {loading ? "Building Dashboard..." : "Build KPI Dashboard Framework"}
          </button>
        </div>
        {result && (
          <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-3" style={{ color: "hsl(225deg, 70%, 55%)" }}>KPI Dashboard Design</h2>
            <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{result}</div>
          </div>
        )}
      </div>
    </main>
  );
}
