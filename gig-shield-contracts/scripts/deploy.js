import fs from "fs";
import { ethers } from "ethers";

async function main() {
  console.log("Starting pure Ethers.js deployment...");

  // 1. Connect directly to your local Hardhat node
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

  // 2. Default Private Key for Hardhat's Account #0
  const privateKey = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";
  const deployer = new ethers.Wallet(privateKey, provider);

  console.log(`Deploying contract with account: ${deployer.address}`);

  // 3. Manually grab the compiled ABI and Bytecode
  const artifactPath = "./artifacts/contracts/GigShieldPolicy.sol/GigShieldPolicy.json";
  const contractJson = JSON.parse(fs.readFileSync(artifactPath, "utf8"));

  // 4. Create the factory and deploy
  const factory = new ethers.ContractFactory(contractJson.abi, contractJson.bytecode, deployer);
  const policy = await factory.deploy();
  await policy.waitForDeployment();

  const contractAddress = await policy.getAddress();
  console.log(`✅ GigShieldPolicy deployed successfully to: ${contractAddress}`);

  // 5. Pre-fund the Liquidity Pool
  console.log("Funding the liquidity pool...");
  
  // THE FIX: Explicitly fetch the exact next transaction number (nonce) from the node
  const nextNonce = await provider.getTransactionCount(deployer.address, "latest");

  const tx = await deployer.sendTransaction({
    to: contractAddress,
    value: ethers.parseEther("1.0"), // 1 ETH
    nonce: nextNonce // Force the correct order
  });
  await tx.wait();

  // 6. Verify the balance
  const balance = await provider.getBalance(contractAddress);
  console.log(`✅ Liquidity Pool funded. Current Balance: ${ethers.formatEther(balance)} ETH`);
  
  console.log("\n--- SAVE THIS ADDRESS ---");
  console.log(`CONTRACT_ADDRESS=${contractAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("Deployment failed:", error);
    process.exit(1);
  });