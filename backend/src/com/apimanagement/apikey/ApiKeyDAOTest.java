package com.apimanagement.apikey;

import java.sql.Timestamp;
import java.time.LocalDateTime;

public class ApiKeyDAOTest {

    public static void main(String[] args) {

        ApiKeyDAO apiKeyDAO = new ApiKeyDAO();

        System.out.println("===== ALL API KEYS =====");

        apiKeyDAO.getAllApiKeys();

        System.out.println("\n===== API KEYS OF USER 1 =====");

        apiKeyDAO.getApiKeysByUserId(1);

        System.out.println("\n===== SAVE API KEY =====");

        Timestamp expiry = Timestamp.valueOf(
            LocalDateTime.now().plusDays(30)
        );

        apiKeyDAO.saveApiKey(
            1,
            "Testing API",
            "demo_hash_001",
            expiry
        );
        System.out.println("\n===== DEACTIVATE API KEY =====");
        apiKeyDAO.deactivateApiKey(1);

        System.out.println("\n===== ACTIVATE API KEY =====");
        apiKeyDAO.activateApiKey(1);

        System.out.println("\n===== REVOKE API KEY =====");
        apiKeyDAO.revokeApiKey(1);

        System.out.println("\n===== CHECK FINAL API KEY STATUS =====");
        apiKeyDAO.getAllApiKeys();

    }
}