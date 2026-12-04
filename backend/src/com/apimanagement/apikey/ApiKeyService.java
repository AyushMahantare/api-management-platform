package com.apimanagement.apikey;

import java.sql.Timestamp;
import java.time.LocalDateTime;

public class ApiKeyService {

    private ApiKeyDAO apiKeyDAO = new ApiKeyDAO();

    public void generateAndSaveApiKey(int userId, String keyName, int expiryDays) {

        // 1. Generate secure API key
        String rawApiKey = ApiKeySecurityUtil.generateApiKey();

        // 2. Hash the API key
        String apiKeyHash = ApiKeySecurityUtil.hashApiKey(rawApiKey);

        // 3. Calculate expiration date
        LocalDateTime expiryDate = LocalDateTime.now().plusDays(expiryDays);

        Timestamp expiresAt = Timestamp.valueOf(expiryDate);

        // 4. Save only the hash in MySQL
        boolean saved = apiKeyDAO.saveApiKey(
                userId,
                keyName,
                apiKeyHash,
                expiresAt
        );

        // 5. Display original key only if saving succeeds
        if (saved) {

            System.out.println("\nAPI Key generated successfully!");

            System.out.println("API Key Name: " + keyName);

            System.out.println("Your API Key: " + rawApiKey);

            System.out.println("Expires At: " + expiresAt);

            System.out.println("\nIMPORTANT: Copy your API key now!");
            System.out.println("You will not be able to view it again.");

        } else {

            System.out.println("API Key generation failed!");
        }
    }
}