export const GIG_SHIELD_ABI = [
  "function purchasePolicy() external payable",
  "function hasActivePolicy(address) view returns (bool)",
  "function triggerPayout(address payable worker, string calldata reason) external",
  "event PolicyPurchased(address indexed worker, uint256 premiumPaid)",
  "event PayoutTriggered(address indexed worker, uint256 amount, string triggerReason)"
];