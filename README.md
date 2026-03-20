## 🛡️ Gig-Shield: Parametric Insurance for the Gig Economy
Built for the DevTrails 2026 Hackathon by Guidewire

Traditional Property & Casualty (P&C) insurance is built for static assets, not dynamic micro-shifts. When extreme weather or sudden disruptions hit a city, gig workers lose their daily wages instantly. They cannot afford to wait weeks for a manual claims adjuster to verify a weather event that is already public knowledge.

Gig-Shield is a decentralized, parametric insurance platform. By utilizing an off-chain AI Oracle to verify localized disruptions in real-time, we trigger instant, trustless payouts from a Web3 Liquidity Pool directly to the worker's wallet. Zero claims adjusters. Zero wait times. Code is law.

## 🎯 The Target Persona & The Problem
The User: Daily-wage delivery partners (e.g., Zomato, Zepto) and rideshare drivers.
The Pain Point: These workers operate on a razor-thin margin. If a severe 4-hour monsoon floods their operational zone, they don't just lose time—they lose the ability to feed their families that night. Legacy insurance requires high premiums and weeks of paperwork. Gig-Shield offers micro-premiums for shift-based coverage, instantly paying out lost wages the moment the AI verifies the weather event.

## 🏗️ System Architecture & Tech Stack
Gig-Shield bridges modern enterprise cloud infrastructure with decentralized ledgers, ensuring scalability and mathematical trust.

The Vault (Web3 / Solidity): A smart contract deployed on a local Hardhat node acts as a trustless liquidity pool. It mathematically guarantees that funds cannot be moved without cryptographic authorization.

The Interface (ReactJS / Zustand): A fast, Tailwind-styled PWA web dashboard where gig workers connect their Web3 wallets (MetaMask) to purchase shift-coverage policies.

The Oracle (Java Spring Boot / PostgreSQL): A secure enterprise backend utilizing Spring Security and web3j. It holds the cryptographic authority to execute the triggerPayout smart contract function, acting as the bridge between off-chain data and on-chain execution.

The Brain (Python / Scikit-learn): A telemetry and anomaly-detection engine that analyzes real-time environmental data via APIs. When a disruption threshold is crossed, it automatically calls the Spring Boot Oracle to initiate the payout sequence.

## 🚨 Adversarial Defense & Anti-Spoofing Strategy
(Phase 1 Market Crash Response)

In response to the critical vulnerability report involving localized syndicates exploiting basic GPS verification to drain beta liquidity pools, Gig-Shield implements a Multi-Layered Oracle Verification architecture. Relying solely on raw X/Y coordinates is a legacy vulnerability. We treat location as a cryptographic proof, ensuring the pool remains secure against coordinated Sybil and sensor-spoofing attacks.

### 1. The Differentiation: Spatial-Temporal AI Validation
Our Python AI Engine shifts from static coordinate checking to Behavioral Anomaly Detection.
Spoofing applications can easily fake static GPS coordinates, but they struggle to fake realistic environmental interaction over time. Our AI analyzes the "journey" to the claim via Velocity Consistency Checks. If a worker exhibits impossible velocities (teleporting across the city), jumps through mapped buildings rather than roads, or maintains a perfectly static location with zero natural GPS drift for hours, the AI immediately classifies the data signature as synthetic and halts the Oracle trigger.

### 2. The Data: Detecting the Coordinated Fraud Ring
To identify a localized syndicate operating via Telegram groups from a single safe hub, Gig-Shield analyzes secondary telemetry data beyond GPS:

Network Fingerprinting (BSSID Overlap): If 50 workers claim to be stranded in 50 different flooded zones, but their devices detect the same Wi-Fi BSSID (router MAC address) or originate from the same hyper-local IP subnet, the AI flags a syndicate ring operating in the same room.

Hardware Sensor Fusion: We cross-reference GPS with the device’s Barometer and Accelerometer. Spoofing apps cannot easily simulate the specific atmospheric pressure drops of a severe storm or the micro-vibrations of an idling delivery bike.

Battery & Power Telemetry: Genuine stranded workers exhibit battery drain and poor signal oscillation. Clusters of claims from devices sitting at 100% battery and actively charging (plugged into AC power) during a widespread power outage indicate high-probability fraud.

### 3. The UX Balance: Protecting the Honest Worker
Gig-Shield is built to protect workers; network drops during severe weather are a reality. We utilize a Smart Quarantine Protocol rather than a binary "Approve or Ban" system, ensuring honest workers are never unfairly penalized.
If a claim is flagged for anomalous data (e.g., poor GPS signal due to heavy cloud cover), the claim is not denied.

The smart contract payout is placed in a temporary Timelock.

The user is placed in a "Graceful Degradation" state on the React frontend.

Once their network stabilizes, the system requests a low-bandwidth "Proof-of-Presence"—such as cell-tower triangulation or an interaction with a localized, dynamic QR code.

This ensures fraudulent syndicates are blocked, while honest workers experiencing bad signals still receive their parametric payout upon secondary verification.

## 🚀 Local Deployment Guide
To run the full end-to-end simulation for the DemoJam:

### 1. Initialize the Blockchain Vault
```bash 
cd gig-shield-contracts
npx hardhat node
# In a new terminal:
npx hardhat run scripts/deploy.js --network localhost
```
### 2. Start the Enterprise Oracle
```bash 
cd gig-shield-core
mvn clean install
mvn spring-boot:run
# Runs securely on localhost:8081
```
### 3. Launch the Worker Interface
```bash 
cd gig-shield-web
npm install
npm run dev
# Connect MetaMask to Localhost:8545 (Chain ID 31337)
``` 

### 4. Trigger the AI Engine
```bash 
cd gig-shield-ai
python weather_monitor.py
# Simulates storm detection and triggers the automated Web3 payout
```