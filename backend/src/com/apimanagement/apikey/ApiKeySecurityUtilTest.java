package com.apimanagement.apikey;

public class ApiKeySecurityUtilTest {

    public static void main(String[] args) {

        String apiKey = ApiKeySecurityUtil.generateApiKey();

        System.out.println("===== ORIGINAL API KEY =====");
        System.out.println(apiKey);

        String hashedKey = ApiKeySecurityUtil.hashApiKey(apiKey);

        System.out.println("\n===== SHA-256 HASH =====");
        System.out.println(hashedKey);

        System.out.println("\n===== HASH LENGTH =====");
        System.out.println(hashedKey.length());

        System.out.println("\n===== VERIFY HASH CONSISTENCY =====");

        String secondHash = ApiKeySecurityUtil.hashApiKey(apiKey);

        System.out.println(hashedKey.equals(secondHash));

    }
}