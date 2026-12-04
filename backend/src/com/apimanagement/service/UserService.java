package com.apimanagement.service;

import java.util.List;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.apimanagement.entity.User;
import com.apimanagement.exception.EmailAlreadyExistsException;
import com.apimanagement.repository.UserRepository;
import com.apimanagement.exception.InvalidCredentialsException;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    // Constructor Injection
    public UserService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Register User
    public User registerUser(User user) {
        if (userRepository.existsByEmail(user.getEmail())) {
            throw new EmailAlreadyExistsException("Email already registered!");
        }
        }

        // Hash password using BCrypt
        user.setPassword(passwordEncoder.encode(user.getPassword()));

        return userRepository.save(user);
    }

    // Get All Users
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // Get User By ID
    public User getUserById(Long id) {

        return userRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("User not found with ID: " + id));
    }

    // Update User
    public User updateUser(Long id, User updatedUser) {

        User existingUser = getUserById(id);

        existingUser.setName(updatedUser.getName());
        existingUser.setEmail(updatedUser.getEmail());

        return userRepository.save(existingUser);
    }

    // Delete User
    public void deleteUser(Long id) {

        User existingUser = getUserById(id);

        userRepository.delete(existingUser);
    }
    public User loginUser(String email, String password) {

        // Find user using email
        User user = userRepository.findByEmail(email);

        // Check user existence
        if (user == null) {
            throw new InvalidCredentialsException("Invalid email or password!");
        }

        // Verify password
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new InvalidCredentialsException("Invalid email or password!");
        }

        // Login successful
        return user;
    }
 // Get Logged-in User Profile
    public User getUserProfile(String email) {

        User user = userRepository.findByEmail(email);

        if (user == null) {
            throw new RuntimeException("User not found!");
        }

        return user;
    }

    // Update Logged-in User Profile
    public User updateUserProfile(String email, String name) {

        User user = getUserProfile(email);

        user.setName(name);

        return userRepository.save(user);
    }
}