package com.apimanagement.database;

import java.sql.Connection;

public class DatabaseConnectionTest {

    public static void main(String[] args) {

        Connection connection = DatabaseConnection.getConnection();

        if (connection != null) {
            System.out.println("JDBC is working!");

            try {
                connection.close();
                System.out.println("Connection closed successfully!");

            } catch (Exception e) {
                e.printStackTrace();
            }
        }
    }
}