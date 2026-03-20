import requests
import time

# 1. Configuration
SPRING_BOOT_URL = "http://localhost:8080/api/payouts/trigger"
# REPLACE THIS with the account address you used in MetaMask to buy the policy
WORKER_WALLET = "0x70997970C51812dc3A010C7d01b50e0d17dc79C8" 

def simulate_weather_monitoring():
    print("🌤️ Weather Engine Started: Monitoring for Gig-Shield...")
    
    # Simulate monitoring for 5 seconds
    time.sleep(5)
    
    print("🚨 ALERT: Extreme Storm Detected in your area!")
    print("🤖 AI Logic: Triggering automatic insurance payout...")

    # 2. Call the Spring Boot Oracle
    payload = {
        "workerAddress": WORKER_WALLET,
        "reason": "Extreme Weather: Level 5 Storm"
    }

    try:
        response = requests.post(SPRING_BOOT_URL, json=payload)
        if response.status_code == 200:
            result = response.json()
            print(f"✅ SUCCESS: {result['message']}")
            print(f"🔗 Blockchain Tx: {result['transactionHash']}")
        else:
            print(f"❌ FAILED: {response.text}")
    except Exception as e:
        print(f"❌ Connection Error: {e}")

if __name__ == "__main__":
    simulate_weather_monitoring()