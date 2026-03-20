import { useWalletStore } from '../store/useWalletStore';

export default function PolicyCard() {
  const { isPolicyActive, weeklyPremium, coveredDisruptions, purchasePolicy } = useWalletStore();

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mt-6 max-w-md mx-auto">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Weekly Income Shield</h2>
          <p className="text-sm text-gray-500 mt-1">Zone: Bangalore South (High Risk)</p>
        </div>
        
        {isPolicyActive ? (
          <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            ACTIVE
          </span>
        ) : (
          <span className="bg-gray-100 text-gray-600 text-xs font-bold px-3 py-1 rounded-full">
            INACTIVE
          </span>
        )}
      </div>

      <div className="mb-6">
        <p className="text-sm font-medium text-gray-700 mb-2">Covered Disruptions:</p>
        <div className="flex flex-wrap gap-2">
          {coveredDisruptions.map((disruption, index) => (
            <span key={index} className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-md border border-blue-100">
              {disruption}
            </span>
          ))}
        </div>
      </div>

      {!isPolicyActive ? (
        <button 
          onClick={purchasePolicy}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-colors flex justify-between items-center"
        >
          <span>Activate 7-Day Cover</span>
          <span className="bg-blue-800 px-2 py-1 rounded text-sm">DC {weeklyPremium}</span>
        </button>
      ) : (
        <div className="w-full bg-green-50 border border-green-200 text-green-800 font-medium py-3 px-4 rounded-xl text-center flex flex-col">
          <span>You are fully protected this week.</span>
          <span className="text-xs text-green-600 mt-1">AI Monitoring Active</span>
        </div>
      )}
    </div>
  );
}