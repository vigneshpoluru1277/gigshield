import "@nomicfoundation/hardhat-ethers"; // <-- THIS IS THE CRITICAL FIX
import "@nomicfoundation/hardhat-toolbox-mocha-ethers";
import { configVariable } from "hardhat/config";

/** @type import('hardhat/config').HardhatUserConfig */
const config = {
  solidity: {
    profiles: {
      default: {
        version: "0.8.28",
      },
      production: {
        version: "0.8.28",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200,
          },
        },
      },
    },
  },
  networks: {
    hardhatMainnet: {
      type: "edr-simulated",
      chainType: "l1",
    },
    hardhatOp: {
      type: "edr-simulated",
      chainType: "op",
    },
    sepolia: {
      type: "http", 
      chainType: "l1",
      url: configVariable("SEPOLIA_RPC_URL") || "https://rpc.sepolia.org",
      accounts: configVariable("SEPOLIA_PRIVATE_KEY") ? [configVariable("SEPOLIA_PRIVATE_KEY")] : [],
    },
  },
};

export default config;