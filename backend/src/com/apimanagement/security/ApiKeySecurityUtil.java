package com.apimanagement.security;

import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;

import org.springframework.stereotype.Component;

@Component
public class ApiKeySecurityUtil {

    private final SecureRandom secureRandom = new SecureRandom();

    // Generate a secure random API key
    public String generateApiKey() {

        byte[] randomBytes = new byte[32];

        secureRandom.nextBytes(randomBytes);

        String randomKey = Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(randomBytes);

        return "am_live_" + randomKey;
    }

    // Generate SHA-256 hash
    public String hashApiKey(String apiKey) {

        try {

            MessageDigest messageDigest =
                    MessageDigest.getInstance("SHA-256");

            byte[] hashBytes = messageDigest.digest(
                    apiKey.getBytes(java.nio.charset.StandardCharsets.UTF_8));

            StringBuilder hexString = new StringBuilder();

            for (byte b : hashBytes) {
                hexString.append(String.format("%02x", b));
            }

            return hexString.toString();

        } catch (Exception e) {
            throw new RuntimeException("Error while hashing API key", e);
        }
    }

    // Extract API key prefix
    public String getKeyPrefix(String apiKey) {

        return apiKey.substring(0, 16);
    }
}