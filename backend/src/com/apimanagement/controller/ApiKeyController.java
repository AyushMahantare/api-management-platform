
package com.apimanagement.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.apimanagement.dto.ApiKeyRequestDTO;
import com.apimanagement.dto.ApiKeyResponseDTO;
import com.apimanagement.entity.User;
import com.apimanagement.repository.UserRepository;
import com.apimanagement.service.ApiKeyService;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import com.apimanagement.dto.ApiKeyValidationRequestDTO;
@RestController
@RequestMapping("/api/apis/{apiId}/keys")
public class ApiKeyController {

    private final ApiKeyService apiKeyService;
    private final UserRepository userRepository;

    public ApiKeyController(
            ApiKeyService apiKeyService,
            UserRepository userRepository) {

        this.apiKeyService = apiKeyService;
        this.userRepository = userRepository;
    }

    // 1. Generate API Key
    @PostMapping
    public ResponseEntity<?> generateApiKey(
            @PathVariable Long apiId,
            @Valid @RequestBody ApiKeyRequestDTO request,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email);

        ApiKeyResponseDTO response = apiKeyService.generateApiKey(
                apiId,
                user.getUserId(),
                request
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // 2. Get All API Keys
    @GetMapping
    public ResponseEntity<?> getApiKeys(
            @PathVariable Long apiId,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email);

        List<ApiKeyResponseDTO> response = apiKeyService.getApiKeys(
                apiId,
                user.getUserId()
        );

        return ResponseEntity.ok(response);
    }

    // 3. Deactivate API Key
    @PutMapping("/{keyId}/deactivate")
    public ResponseEntity<?> deactivateApiKey(
            @PathVariable Long apiId,
            @PathVariable Long keyId,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email);

        apiKeyService.deactivateApiKey(
                apiId,
                keyId,
                user.getUserId()
        );

        return ResponseEntity.ok(
                "API key deactivated successfully!"
        );
    }

    // 4. Activate API Key
    @PutMapping("/{keyId}/activate")
    public ResponseEntity<?> activateApiKey(
            @PathVariable Long apiId,
            @PathVariable Long keyId,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email);

        apiKeyService.activateApiKey(
                apiId,
                keyId,
                user.getUserId()
        );

        return ResponseEntity.ok(
                "API key activated successfully!"
        );
    }

    // 5. Revoke API Key
    @PutMapping("/{keyId}/revoke")
    public ResponseEntity<?> revokeApiKey(
            @PathVariable Long apiId,
            @PathVariable Long keyId,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email);

        apiKeyService.revokeApiKey(
                apiId,
                keyId,
                user.getUserId()
        );

        return ResponseEntity.ok(
                "API key revoked permanently!"
        );
    }
    @PostMapping("/validate")
    public ResponseEntity<?> validateApiKey(
            @RequestBody ApiKeyValidationRequestDTO request) {

        boolean valid = apiKeyService.validateApiKey(request.getApiKey());

        if (valid) {
            return ResponseEntity.ok("API Key is valid");
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body("Invalid or expired API Key");
    }
}
