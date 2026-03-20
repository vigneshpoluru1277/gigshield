package com.unicorn.gigshieldcore.controllers;

import com.unicorn.gigshieldcore.services.SmartContractService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/payouts")
@CrossOrigin(origins = "*") // Allows your React app to call this
public class PayoutController {

    @Autowired
    private SmartContractService smartContractService;

    @PostMapping("/trigger")
    public Map<String, String> trigger(@RequestBody Map<String, String> request) {
        String address = request.get("workerAddress");
        String reason = request.get("reason");

        try {
            String txHash = smartContractService.executePayout(address, reason);
            return Map.of(
                "status", "SUCCESS",
                "transactionHash", txHash,
                "message", "Payout sent to " + address
            );
        } catch (Exception e) {
            return Map.of("status", "FAILED", "error", e.getMessage());
        }
    }
}