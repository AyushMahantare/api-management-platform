package com.apimanagement.apikey;

public class ApiKeyServiceTest {

    public static void main(String[] args) {

        ApiKeyService apiKeyService = new ApiKeyService();

        apiKeyService.generateAndSaveApiKey(
                1,
                "Validation Test API",
                30
        );
    }
}