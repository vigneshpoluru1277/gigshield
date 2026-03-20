// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title GigShieldPolicy
 * @dev Parametric insurance contract for gig workers. 
 * Payouts are triggered exclusively by an authorized off-chain Oracle (Spring Boot Backend).
 */
contract GigShieldPolicy is Ownable {
    
    // Tracks active policy status for each worker's wallet address
    mapping(address => bool) public hasActivePolicy;
    
    // Example fixed payout amount (can be made dynamic based on backend input)
    uint256 public constant PAYOUT_AMOUNT = 0.05 ether; 

    // Events allow your React frontend and Web3.js listeners to update the UI instantly
    event PolicyPurchased(address indexed worker, uint256 premiumPaid);
    event PayoutTriggered(address indexed worker, uint256 amount, string triggerReason);
    event PoolFunded(address indexed funder, uint256 amount);

    /**
     * @dev Sets the deployer (which will be your Spring Boot backend's wallet) as the initial owner.
     */
    constructor() Ownable(msg.sender) {}

    /**
     * @dev Called by the React frontend when a worker buys a weekly policy.
     */
    function purchasePolicy() external payable {
        require(msg.value > 0, "Premium amount must be greater than zero");
        require(!hasActivePolicy[msg.sender], "Worker already has an active policy");

        hasActivePolicy[msg.sender] = true;
        
        emit PolicyPurchased(msg.sender, msg.value);
    }

    /**
     * @dev Called exclusively by the Spring Boot Oracle when the Python AI detects a weather/disruption event.
     * @param worker The wallet address of the gig worker to compensate.
     * @param reason A string descriptor for the dashboard (e.g., "Severe Flooding - Zone 4").
     */
    function triggerPayout(address payable worker, string calldata reason) external onlyOwner {
        require(hasActivePolicy[worker], "Worker does not have an active policy or was already paid out");
        require(address(this).balance >= PAYOUT_AMOUNT, "Insufficient liquidity pool balance");

        // 1. Deactivate policy BEFORE transfer to prevent Reentrancy attacks
        hasActivePolicy[worker] = false;

        // 2. Transfer the funds
        (bool success, ) = worker.call{value: PAYOUT_AMOUNT}("");
        require(success, "ETH transfer failed");

        emit PayoutTriggered(worker, PAYOUT_AMOUNT, reason);
    }

    /**
     * @dev Allows the platform admins or investors to deposit funds into the insurance pool.
     */
    receive() external payable {
        emit PoolFunded(msg.sender, msg.value);
    }
}