package com.apimanagement.apikey;

import java.sql.Connection;
import java.security.MessageDigest;
import java.util.HexFormat;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;

import com.apimanagement.database.DatabaseConnection;

public class ApiKeyDAO {

    // Retrieve all API keys
    public void getAllApiKeys() {

        String sql = "SELECT * FROM api_keys";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql);
             ResultSet resultSet = statement.executeQuery()) {

            while (resultSet.next()) {

                System.out.println("Key ID: " + resultSet.getInt("key_id"));

                System.out.println("User ID: " + resultSet.getInt("user_id"));

                System.out.println("Key Name: " + resultSet.getString("key_name"));

                System.out.println("Status: " + resultSet.getString("status"));

                System.out.println("Expiry: " + resultSet.getTimestamp("expires_at"));

                System.out.println("-------------------------");
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }


    // Retrieve API keys by user ID
    public void getApiKeysByUserId(int userId) {

        String sql = "SELECT * FROM api_keys WHERE user_id = ?";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, userId);

            try (ResultSet resultSet = statement.executeQuery()) {

                while (resultSet.next()) {

                    System.out.println("Key ID: " + resultSet.getInt("key_id"));

                    System.out.println("Key Name: " + resultSet.getString("key_name"));

                    System.out.println("Status: " + resultSet.getString("status"));

                    System.out.println("-------------------------");
                }
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

 // Save API key hash in MySQL
    public boolean saveApiKey(int userId, String keyName,
            String apiKeyHash, Timestamp expiresAt) {

        String sql = "INSERT INTO api_keys "
                + "(user_id, key_name, api_key_hash, status, expires_at) "
                + "VALUES (?, ?, ?, 'ACTIVE', ?)";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, userId);
            statement.setString(2, keyName);
            statement.setString(3, apiKeyHash);
            statement.setTimestamp(4, expiresAt);

            int rows = statement.executeUpdate();

            return rows > 0;

        } catch (SQLException e) {
            System.out.println("Failed to save API key!");
            e.printStackTrace();
            return false;
        }
    }
    public void deactivateApiKey(int keyId) {

        String sql = "UPDATE api_keys SET status = 'INACTIVE' "
                   + "WHERE key_id = ? AND status = 'ACTIVE'";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, keyId);

            int rows = statement.executeUpdate();

            if (rows > 0) {
                System.out.println("API Key deactivated successfully!");
            } else {
                System.out.println("API Key not found or not active!");
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
    public void activateApiKey(int keyId) {

        String sql = "UPDATE api_keys SET status = 'ACTIVE' "
                   + "WHERE key_id = ? AND status = 'INACTIVE' "
                   + "AND (expires_at IS NULL OR expires_at > NOW())";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, keyId);

            int rows = statement.executeUpdate();

            if (rows > 0) {
                System.out.println("API Key activated successfully!");
            } else {
                System.out.println(
                    "API Key not found, expired, or cannot be activated!"
                );
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
    public void revokeApiKey(int keyId) {

        String sql = "UPDATE api_keys SET status = 'REVOKED' "
                   + "WHERE key_id = ? AND status != 'REVOKED'";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, keyId);

            int rows = statement.executeUpdate();

            if (rows > 0) {
                System.out.println("API Key revoked permanently!");
            } else {
                System.out.println("API Key not found or already revoked!");
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
 // Validate API key using its SHA-256 hash
 // Secure API key validation
    public boolean validateApiKey(String rawApiKey) {

        // Step 1: Check empty or null input
        if (rawApiKey == null || rawApiKey.isBlank()) {

            System.out.println("API key cannot be empty!");

            return false;
        }

        // Step 2: Generate SHA-256 hash
        String apiKeyHash = ApiKeySecurityUtil.hashApiKey(rawApiKey);

        String sql = "SELECT api_key_hash FROM api_keys "
                   + "WHERE api_key_hash = ? "
                   + "AND status = 'ACTIVE' "
                   + "AND (expires_at IS NULL OR expires_at > NOW())";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setString(1, apiKeyHash);

            try (ResultSet resultSet = statement.executeQuery()) {

                if (resultSet.next()) {

                    // Step 3: Constant-time hash comparison
                    String storedHash = resultSet.getString("api_key_hash");

                    byte[] storedBytes = HexFormat.of().parseHex(storedHash);

                    byte[] calculatedBytes = HexFormat.of().parseHex(apiKeyHash);

                    return MessageDigest.isEqual(storedBytes, calculatedBytes);
                }

                return false;
            }

        } catch (Exception e) {

            System.out.println("API key validation failed!");

            e.printStackTrace();

            return false;
        }
    }
}