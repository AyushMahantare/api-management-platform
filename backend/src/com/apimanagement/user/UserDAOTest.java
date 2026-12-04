package com.apimanagement.user;

public class UserDAOTest {

    public static void main(String[] args) {

        UserDAO userDAO = new UserDAO();

        System.out.println("===== ALL USERS =====");
        userDAO.getAllUsers();

        System.out.println("\n===== FIND USER BY ID =====");
        userDAO.getUserById(1);

        System.out.println("\n===== UPDATE USER =====");

        userDAO.updateUser(1, "Ayush Updated",
                          "ayush@gmail.com", "USER");

        System.out.println("\n===== CHECK UPDATED USER =====");

        userDAO.getUserById(1);

        System.out.println("\n===== DELETE USER =====");
        userDAO.deleteUser(3);

        System.out.println("\n===== CHECK REMAINING USERS =====");
        userDAO.getAllUsers();

    }
}