package com.apimanagement.apikey;

import java.sql.Timestamp;
import java.time.LocalDateTime;

public class ApiKeyValidationTest {

    public static void main(String[] args) {

        ApiKeyDAO dao = new ApiKeyDAO();

        // Replace with your actual API key
        String correctApiKey = "ak_AHeLEy6Ms7cOkO-agKTOfWTEjli7r-QlClUJXD-7Uy8";


        int keyId =10;

        // TEST 1: Active API key
        System.out.println("\n===== ACTIVE KEY TEST =====");

        System.out.println(dao.validateApiKey(correctApiKey));


        // TEST 2: Incorrect API key
        System.out.println("\n===== WRONG KEY TEST =====");

        System.out.println(dao.validateApiKey("ak_wrong123"));


        // TEST 3: Deactivate API key
        System.out.println("\n===== INACTIVE KEY TEST =====");

        dao.deactivateApiKey(keyId);

        System.out.println(dao.validateApiKey(correctApiKey));


        // TEST 4: Reactivate API key
        System.out.println("\n===== REACTIVATED KEY TEST =====");

        dao.activateApiKey(keyId);

        System.out.println(dao.validateApiKey(correctApiKey));


        // TEST 5: Revoke API key
        System.out.println("\n===== REVOKED KEY TEST =====");

        dao.revokeApiKey(keyId);

        System.out.println(dao.validateApiKey(correctApiKey));


        // TEST 6: Try activating revoked key
        System.out.println("\n===== REACTIVATE REVOKED KEY TEST =====");

        dao.activateApiKey(keyId);

        System.out.println(dao.validateApiKey(correctApiKey));


        // TEST 7: Expired API key
        System.out.println("\n===== EXPIRED KEY TEST =====");

        String expiredKey = ApiKeySecurityUtil.generateApiKey();

        String expiredHash = ApiKeySecurityUtil.hashApiKey(expiredKey);

        Timestamp pastDate = Timestamp.valueOf(
                LocalDateTime.now().minusDays(1)

        );



        System.out.println("\n===== NULL KEY TEST =====");
        System.out.println(dao.validateApiKey(null));

        System.out.println("\n===== EMPTY KEY TEST =====");
        System.out.println(dao.validateApiKey(""));

        System.out.println("\n===== BLANK KEY TEST =====");
        System.out.println(dao.validateApiKey("   "));

        boolean saved = dao.saveApiKey(
                1,
                "Expired Test API",
                expiredHash,
                pastDate
        );

        if (saved) {
            System.out.println(dao.validateApiKey(expiredKey));
        }


    }
}