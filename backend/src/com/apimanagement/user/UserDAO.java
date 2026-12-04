package com.apimanagement.user;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

import com.apimanagement.database.DatabaseConnection;

public class UserDAO {

    public void saveUser(String name, String email,
                         String password, String role) {

        String sql = "INSERT INTO users (name, email, password, role) "
                   + "VALUES (?, ?, ?, ?)";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setString(1, name);
            statement.setString(2, email);
            statement.setString(3, password);
            statement.setString(4, role);

            int rows = statement.executeUpdate();

            if (rows > 0) {
                System.out.println("User registered successfully!");
            }

        } catch (SQLException e) {

            if (e.getErrorCode() == 1062) {
                System.out.println("Email already registered!");
            } else {
                System.out.println("Database error: " + e.getMessage());
            }
        }
    }
    public void getAllUsers() {

        String sql = "SELECT * FROM users";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql);
             java.sql.ResultSet resultSet = statement.executeQuery()) {

            while (resultSet.next()) {

                System.out.println("User ID: " + resultSet.getInt("user_id"));
                System.out.println("Name: " + resultSet.getString("name"));
                System.out.println("Email: " + resultSet.getString("email"));
                System.out.println("Role: " + resultSet.getString("role"));
                System.out.println("-------------------------");
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
    public void getUserById(int userId) {

        String sql = "SELECT * FROM users WHERE user_id = ?";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, userId);

            try (java.sql.ResultSet resultSet = statement.executeQuery()) {

                if (resultSet.next()) {

                    System.out.println("User Found!");
                    System.out.println("ID: " + resultSet.getInt("user_id"));
                    System.out.println("Name: " + resultSet.getString("name"));
                    System.out.println("Email: " + resultSet.getString("email"));

                } else {
                    System.out.println("User not found!");
                }
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
    public void updateUser(int userId, String name, String email, String role) {

        String sql = "UPDATE users SET name = ?, email = ?, role = ? WHERE user_id = ?";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setString(1, name);
            statement.setString(2, email);
            statement.setString(3, role);
            statement.setInt(4, userId);

            int rows = statement.executeUpdate();

            if (rows > 0) {
                System.out.println("User updated successfully!");
            } else {
                System.out.println("User not found!");
            }

        } catch (SQLException e) {
            if (e.getErrorCode() == 1062) {
                System.out.println("Email already used by another user!");
            } else {
                e.printStackTrace();
            }
        }
    }
    public void deleteUser(int userId) {

        String sql = "DELETE FROM users WHERE user_id = ?";

        try (Connection connection = DatabaseConnection.getConnection();
             PreparedStatement statement = connection.prepareStatement(sql)) {

            statement.setInt(1, userId);

            int rows = statement.executeUpdate();

            if (rows > 0) {
                System.out.println("User deleted successfully!");
            } else {
                System.out.println("User not found!");
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}