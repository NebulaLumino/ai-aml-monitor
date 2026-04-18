'use client';
import { useState } from "react";

export default function Home() {
  const [TransactionType, setTransactionType] = useState("");
  const [CustomerRiskTier, setCustomerRiskTier] = useState("");
  const [Jurisdiction, setJurisdiction] = useState("");
  const [Amount, setAmount] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const accentColor = "hsl(185,60%,55%)";

  const handleGenerate = async () => {
    const body = {
      transaction_type: TransactionType,
        customer_risk_tier: CustomerRiskTier,
        jurisdiction: Jurisdiction,
        amount: Amount,
    };
        setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "No response");
    } catch (e: any) {
      setOutput("Error: " + e.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      {/* Header */}
      <header className="border-b border-white/10 px-6 py-5 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: accentColor }}>Ai Aml Monitor</h1>
          <p className="text-gray-400 text-sm mt-0.5">transaction_type + customer_risk_tier + jurisdiction + amount</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
          DeepSeek-powered
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-0">
        {/* Input Panel */}
        <div className="p-6 lg:p-8 flex flex-col gap-5 border-r border-white/5">
          <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">Input</div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-gray-300 font-medium" htmlFor="transaction_type">TransactionType</label>
              <input
                id="transaction_type"
                type="text"
                value={TransactionType}
                onChange={e => setTransactionType(e.target.value)}
                placeholder="Enter transaction type..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 text-sm"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-gray-300 font-medium" htmlFor="customer_risk_tier">CustomerRiskTier</label>
              <input
                id="customer_risk_tier"
                type="text"
                value={CustomerRiskTier}
                onChange={e => setCustomerRiskTier(e.target.value)}
                placeholder="Enter customer risk tier..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 text-sm"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-gray-300 font-medium" htmlFor="jurisdiction">Jurisdiction</label>
              <input
                id="jurisdiction"
                type="text"
                value={Jurisdiction}
                onChange={e => setJurisdiction(e.target.value)}
                placeholder="Enter jurisdiction..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 text-sm"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm text-gray-300 font-medium" htmlFor="amount">Amount</label>
              <input
                id="amount"
                type="text"
                value={Amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="Enter amount..."
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 text-sm"
              />
            </div>
          <button
            onClick={handleGenerate}
            disabled={loading || !TransactionType || !CustomerRiskTier || !Jurisdiction || !Amount}
            className="rounded-lg py-3 text-sm font-semibold text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:brightness-110 active:scale-95"
            style={{ backgroundColor: accentColor }}
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>

        {/* Output Panel */}
        <div className="p-6 lg:p-8 flex flex-col gap-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-gray-500">Output</div>
          <div className="flex-1 bg-gray-900/60 border border-white/10 rounded-lg p-5 text-sm text-gray-300 whitespace-pre-wrap overflow-auto prose prose-invert prose-sm max-w-none">
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
                Generating response...
              </span>
            ) : output ? (
              output
            ) : (
              <span className="text-gray-600">Response will appear here.</span>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
