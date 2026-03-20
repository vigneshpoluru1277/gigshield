package com.unicorn.gigshieldcore.services;

import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.web3j.abi.FunctionEncoder;
import org.web3j.abi.datatypes.Address;
import org.web3j.abi.datatypes.Function;
import org.web3j.abi.datatypes.Utf8String;
import org.web3j.crypto.Credentials;
import org.web3j.crypto.RawTransaction;
import org.web3j.crypto.TransactionEncoder;
import org.web3j.protocol.Web3j;
import org.web3j.protocol.core.DefaultBlockParameterName;
import org.web3j.protocol.core.methods.response.EthGetTransactionCount;
import org.web3j.protocol.core.methods.response.EthSendTransaction;
import org.web3j.protocol.http.HttpService;
import org.web3j.utils.Numeric;

import java.math.BigInteger;
import java.util.Arrays;
import java.util.Collections;

@Service
public class SmartContractService {

    @Value("${web3.rpc-url}")
    private String rpcUrl;

    @Value("${web3.contract-address}")
    private String contractAddress;

    @Value("${web3.oracle-private-key}")
    private String privateKey;

    private Web3j web3j;
    private Credentials credentials;

    // Standard Gas limits for local testing
    private final BigInteger GAS_PRICE = BigInteger.valueOf(20_000_000_000L);
    private final BigInteger GAS_LIMIT = BigInteger.valueOf(6721975L);

    @PostConstruct
    public void init() {
        // Connect to Hardhat
        this.web3j = Web3j.build(new HttpService(rpcUrl));
        // Load the Deployer's Wallet
        this.credentials = Credentials.create(privateKey);
        System.out.println("✅ Web3 Oracle Initialized. Connected to Hardhat with address: " + credentials.getAddress());
    }

    /**
     * Executes the triggerPayout function on the Solidity contract.
     */
    public String executePayout(String workerWalletAddress, String reason) {
        try {
            System.out.println("🚨 Triggering Payout for: " + workerWalletAddress + " | Reason: " + reason);

            // 1. Define the Solidity function we want to call
            Function function = new Function(
                    "triggerPayout",
                    Arrays.asList(new Address(workerWalletAddress), new Utf8String(reason)),
                    Collections.emptyList()
            );

            // 2. Encode the function data
            String encodedFunction = FunctionEncoder.encode(function);

            // 3. Get the current transaction count (Nonce) to prevent overlapping transactions
            EthGetTransactionCount ethGetTransactionCount = web3j.ethGetTransactionCount(
                    credentials.getAddress(), DefaultBlockParameterName.LATEST).send();
            BigInteger nonce = ethGetTransactionCount.getTransactionCount();

            // 4. Create the raw transaction
            RawTransaction rawTransaction = RawTransaction.createTransaction(
                    nonce, GAS_PRICE, GAS_LIMIT, contractAddress, encodedFunction);

            // 5. Sign the transaction with the Oracle's Private Key
            byte[] signedMessage = TransactionEncoder.signMessage(rawTransaction, credentials);
            String hexValue = Numeric.toHexString(signedMessage);

            // 6. Send it to the blockchain!
            EthSendTransaction ethSendTransaction = web3j.ethSendRawTransaction(hexValue).send();

            if (ethSendTransaction.hasError()) {
                throw new RuntimeException("Blockchain Error: " + ethSendTransaction.getError().getMessage());
            }

            String transactionHash = ethSendTransaction.getTransactionHash();
            System.out.println("✅ Payout Successful! Transaction Hash: " + transactionHash);
            
            return transactionHash;

        } catch (Exception e) {
            System.err.println("❌ Failed to execute payout: " + e.getMessage());
            throw new RuntimeException("Payout Execution Failed", e);
        }
    }
}