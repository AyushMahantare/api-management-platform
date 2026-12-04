package com.apimanagement.apikey;

import java.security.SecureRandom;
import java.util.Base64;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.HexFormat;

public class ApiKeySecurityUtil {

    private static final SecureRandom secureRandom = new SecureRandom();

    public static String generateApiKey() {

        byte[] randomBytes = new byte[32];

        secureRandom.nextBytes(randomBytes);

        String apiKey = Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(randomBytes);

        return "ak_" + apiKey;
    }
    public static String hashApiKey(String apiKey) {

        try {

            MessageDigest messageDigest =
                    MessageDigest.getInstance("SHA-256");

            byte[] hashBytes = messageDigest.digest(
                    apiKey.getBytes(java.nio.charset.StandardCharsets.UTF_8)
            );

            return HexFormat.of().formatHex(hashBytes);

        } catch (NoSuchAlgorithmException e) {

            throw new IllegalStateException("SHA-256 algorithm not available", e);

        }
    }
}