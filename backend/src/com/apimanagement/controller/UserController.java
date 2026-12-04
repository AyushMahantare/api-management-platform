
package com.apimanagement.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.apimanagement.dto.ApiResponse;
import com.apimanagement.dto.UserLoginDTO;
import com.apimanagement.dto.UserRegistrationDTO;
import com.apimanagement.entity.User;
import com.apimanagement.service.UserService;
import com.apimanagement.security.JwtService;
import org.springframework.security.core.Authentication;
import com.apimanagement.dto.UserProfileUpdateDTO;
@RestController
@RequestMapping("/api/users")
@Validated
public class UserController {

    private final UserService userService;
    private final JwtService jwtService;

    // Constructor Injection
    public UserController(UserService userService, JwtService jwtService) {
        this.userService = userService;
        this.jwtService = jwtService;
    }

    // Register User
    @PostMapping("/register")
    public ResponseEntity<ApiResponse> registerUser(
            @Valid @RequestBody UserRegistrationDTO request) {

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());

        userService.registerUser(user);

        ApiResponse response = new ApiResponse(
                true,
                "User registered successfully!",
                "Registration completed"
        );

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    // Login User
    @PostMapping("/login")
    public ResponseEntity<ApiResponse> loginUser(
            @Valid @RequestBody UserLoginDTO request) {

        // Verify user credentials
        User user = userService.loginUser(
                request.getEmail(),
                request.getPassword()
        );

        // Generate JWT token
        String token = jwtService.generateToken(user.getEmail());

        // Prepare response data
        Map<String, String> tokenData = Map.of(
                "token", token,
                "tokenType", "Bearer"
        );

        ApiResponse response = new ApiResponse(
                true,
                "Login successful!",
                tokenData
        );

        return ResponseEntity.ok(response);
    }
 // Get Logged-in User Profile
    @GetMapping("/profile")
    public ResponseEntity<ApiResponse> getUserProfile(
            Authentication authentication) {

        String email = authentication.getName();

        User user = userService.getUserProfile(email);

        Map<String, Object> profileData = Map.of(
                "userId", user.getUserId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "role", user.getRole(),
                "status", user.getStatus(),
                "createdAt", user.getCreatedAt()
        );

        ApiResponse response = new ApiResponse(
                true,
                "Profile retrieved successfully!",
                profileData
        );

        return ResponseEntity.ok(response);
    }


    // Update Logged-in User Profile
    @PutMapping("/profile")
    public ResponseEntity<ApiResponse> updateUserProfile(
            @Valid @RequestBody UserProfileUpdateDTO request,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userService.updateUserProfile(
                email,
                request.getName()
        );

        Map<String, Object> profileData = Map.of(
                "userId", user.getUserId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "role", user.getRole(),
                "status", user.getStatus(),
                "createdAt", user.getCreatedAt()
        );

        ApiResponse response = new ApiResponse(
                true,
                "Profile updated successfully!",
                profileData
        );

        return ResponseEntity.ok(response);
    }
}
