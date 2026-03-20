import React, { useState, useEffect } from 'react';

export default function App() {
  const [walletAddress, setWalletAddress] = useState('');
  const [isCovered, setIsCovered] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Simulates the MetaMask connection
  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setWalletAddress(accounts[0]);
      } catch (error) {
        console.error("Wallet connection failed", error);
      }
    } else {
      alert('Please install MetaMask!');
    }
  };

  // Simulates the Smart Contract interaction
  const buyCoverage = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsCovered(true);
    }, 2000); // 2 second simulated blockchain delay
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500 selection:text-white">
      {/* Navigation Bar */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🛡️</span>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
              Gig-Shield
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-medium tracking-wide">
              🟢 Hardhat Network Live
            </span>
            {walletAddress ? (
              <div className="px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm font-mono flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                {walletAddress.substring(0, 6)}...{walletAddress.substring(38)}
              </div>
            ) : (
              <button 
                onClick={connectWallet}
                className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition-colors text-white text-sm font-semibold shadow-lg shadow-blue-500/20"
              >
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      </nav>
      {/* --- START OPENING GRAPHIC HERO SECTION --- */}
      <div className="relative overflow-hidden border-b border-slate-800/50 pt-20 pb-24 flex flex-col items-center justify-center text-center">
        {/* Animated Background Glow Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-indigo-500/20 blur-[80px] rounded-full pointer-events-none"></div>

        {/* Phase 1 Defense Badge */}
        <div className="relative z-10 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-semibold tracking-wide mb-8 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
          Anti-Spoofing Protocol Engaged
        </div>

        {/* Main Title */}
        <h1 className="relative z-10 text-6xl md:text-8xl font-extrabold text-white tracking-tight mb-6">
          Gig-<span className="bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">Shield</span>
        </h1>

        {/* Subtitle */}
        <p className="relative z-10 text-lg md:text-xl text-slate-400 max-w-2xl mx-auto px-4 font-medium">
          Decentralized, parametric insurance. <br className="hidden sm:block" />
          Powered by an AI Oracle. Executed by the Blockchain.
        </p>
      </div>
      {/* --- END OPENING GRAPHIC HERO SECTION --- */}
      {/* Main Dashboard */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Purchase Card */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
              <h2 className="text-lg font-semibold text-white mb-2">Shift Coverage</h2>
              <p className="text-slate-400 text-sm mb-6">Parametric protection against extreme weather and network disruptions.</p>
              
              <div className="bg-slate-950 rounded-xl p-4 mb-6 border border-slate-800">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-slate-400 text-sm">Premium</span>
                  <span className="text-white font-mono font-bold">0.01 ETH</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Max Payout</span>
                  <span className="text-emerald-400 font-mono font-bold">0.50 ETH</span>
                </div>
              </div>

              {!walletAddress ? (
                <button disabled className="w-full py-3 rounded-xl bg-slate-800 text-slate-500 font-semibold cursor-not-allowed">
                  Connect Wallet to Buy
                </button>
              ) : isCovered ? (
                <div className="w-full py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold text-center flex items-center justify-center gap-2">
                  <span>✅</span> Coverage Active
                </div>
              ) : (
                <button 
                  onClick={buyCoverage}
                  disabled={isProcessing}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-2"
                >
                  {isProcessing ? 'Confirming in Wallet...' : 'Buy Weekly Cover'}
                </button>
              )}
            </div>
          </div>

          {/* Right Column: AI & System Status */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <span>🛰️</span> Oracle Telemetry & Anti-Spoofing
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">AI Weather Engine</div>
                  <div className="flex items-center gap-2 text-emerald-400 font-mono text-sm">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    Monitoring Active
                  </div>
                </div>
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Spatial-Temporal Validation</div>
                  <div className="text-slate-300 font-mono text-sm">Enforcing GPS Drift</div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-sm font-medium text-slate-400 mb-2">Recent System Logs</div>
                <div className="bg-slate-950 rounded-lg p-3 font-mono text-xs text-slate-500 border border-slate-800/50 space-y-2">
                  <p className="text-slate-400">[SYSTEM] Spring Boot Oracle initialized on port 8081.</p>
                  <p className="text-slate-400">[DEFENSE] Anti-Sybil BSSID Overlap filter activated.</p>
                  {isCovered && (
                    <p className="text-blue-400 animate-pulse">[SMART CONTRACT] Policy minted for {walletAddress.substring(0,6)}...</p>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}