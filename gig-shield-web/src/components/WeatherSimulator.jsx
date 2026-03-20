import { useState } from 'react';
import { useWalletStore } from '../store/useWalletStore';

export default function WeatherSimulator() {
  const { isPolicyActive, receivePayout } = useWalletStore();
  const [alert, setAlert] = useState(null);

  const handleTrigger = (event, payoutAmount) => {
    if (!isPolicyActive) {
      setAlert({ 
        type: 'danger', 
        message: `🚨 ${event} hit! You have no active cover. Income lost.` 
      });
      return;
    }

    // Trigger the Zustand store payout
    receivePayout(payoutAmount);
    setAlert({ 
      type: 'success', 
      message: `✅ ${event} detected! Smart Contract triggered. DC ${payoutAmount} deposited.` 
    });

    // Clear alert after 4 seconds
    setTimeout(() => setAlert(null), 4000);
  };

  return (
    <div className="mt-8 max-w-md mx-auto border-t border-gray-200 pt-8">
      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
        ⚡ Demo: Simulate External Triggers
      </h3>

      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={() => handleTrigger('Extreme Rainfall (>60mm/hr)', 800)}
          className="bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold py-3 px-4 rounded-xl transition-colors shadow-sm"
        >
          🌧️ Trigger Flood
        </button>
        <button 
          onClick={() => handleTrigger('Zone Curfew / Strike', 1200)}
          className="bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold py-3 px-4 rounded-xl transition-colors shadow-sm"
        >
          🚧 Trigger Curfew
        </button>
      </div>

      {alert && (
        <div className={`mt-6 p-4 rounded-xl text-sm font-bold animate-pulse ${
          alert.type === 'success' ? 'bg-green-100 text-green-800 border border-green-300' : 'bg-red-100 text-red-800 border border-red-300'
        }`}>
          {alert.message}
        </div>
      )}
    </div>
  );
}