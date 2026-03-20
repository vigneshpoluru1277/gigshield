import { useWalletStore } from '../store/useWalletStore';

export default function Navbar() {
  const { balance } = useWalletStore();

  return (
    <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-xl">G</span>
        </div>
        <h1 className="font-bold text-xl tracking-tight text-gray-800">GigShield</h1>
      </div>
      
      <div className="bg-green-100 px-4 py-2 rounded-full border border-green-200">
        <span className="text-green-800 font-bold text-sm">DC {balance.toLocaleString()}</span>
      </div>
    </nav>
  );
}