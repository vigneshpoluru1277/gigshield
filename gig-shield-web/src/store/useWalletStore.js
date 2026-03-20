import { create } from 'zustand';
import { ethers } from 'ethers';
import { GIG_SHIELD_ABI } from '../services/contractABI';

// The address you just deployed!
const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; 

export const useWalletStore = create((set, get) => ({
  account: null,
  provider: null,
  signer: null,
  contract: null,
  hasActivePolicy: false,
  isConnecting: false,

  connectWallet: async () => {
    set({ isConnecting: true });
    try {
      if (!window.ethereum) {
        alert("Please install MetaMask!");
        return;
      }

      // Request account access
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();
      
      // Initialize the contract instance
      const contract = new ethers.Contract(CONTRACT_ADDRESS, GIG_SHIELD_ABI, signer);

      // Check if they already have a policy
      const policyStatus = await contract.hasActivePolicy(accounts[0]);

      set({ 
        account: accounts[0], 
        provider, 
        signer,
        contract,
        hasActivePolicy: policyStatus,
      });

    } catch (error) {
      console.error("Connection failed:", error);
    } finally {
      set({ isConnecting: false });
    }
  },

  buyPolicy: async () => {
    const { contract } = get();
    if (!contract) return;

    try {
      // Send 0.01 ETH as the premium
      const tx = await contract.purchasePolicy({ value: ethers.parseEther("0.01") });
      await tx.wait(); // Wait for the block to be mined
      
      set({ hasActivePolicy: true });
      alert("Policy Activated Successfully!");
    } catch (error) {
      console.error("Purchase failed:", error);
      alert("Transaction failed or rejected.");
    }
  }
}));