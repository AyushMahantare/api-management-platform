package com.apimanagement.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.apimanagement.dto.ApiKeyRequestDTO;
import com.apimanagement.dto.ApiKeyResponseDTO;
import com.apimanagement.entity.Api;
import com.apimanagement.entity.ApiKey;
import com.apimanagement.repository.ApiKeyRepository;
import com.apimanagement.repository.ApiRepository;
import com.apimanagement.security.ApiKeySecurityUtil;

@Service
public class ApiKeyService {

    private final ApiKeyRepository apiKeyRepository;
    private final ApiRepository apiRepository;
    private final ApiKeySecurityUtil securityUtil;

    public ApiKeyService(
            ApiKeyRepository apiKeyRepository,
            ApiRepository apiRepository,
            ApiKeySecurityUtil securityUtil) {

        this.apiKeyRepository = apiKeyRepository;
        this.apiRepository = apiRepository;
        this.securityUtil = securityUtil;
    }

    // Generate API Key
    @Transactional
    public ApiKeyResponseDTO generateApiKey(
            Long apiId,
            Long userId,
            ApiKeyRequestDTO request) {

        Api api = apiRepository
                .findByApiIdAndUserUserId(apiId, userId)
                .orElseThrow(() ->
                        new RuntimeException("API not found"));

        if (api.getStatus() != Api.ApiStatus.ACTIVE) {
            throw new RuntimeException(
                    "Cannot generate key for inactive API");
        }

        String originalKey = securityUtil.generateApiKey();

        ApiKey apiKey = new ApiKey();

        apiKey.setKeyName(request.getKeyName());
        apiKey.setKeyHash(securityUtil.hashApiKey(originalKey));
        apiKey.setKeyPrefix(securityUtil.getKeyPrefix(originalKey));
        apiKey.setExpiresAt(request.getExpiresAt());
        apiKey.setApi(api);
        apiKey.setStatus(ApiKey.KeyStatus.ACTIVE);

        ApiKey savedKey = apiKeyRepository.save(apiKey);

        ApiKeyResponseDTO response = new ApiKeyResponseDTO();

        response.setKeyId(savedKey.getKeyId());
        response.setKeyName(savedKey.getKeyName());
        response.setApiKey(originalKey);
        response.setKeyPrefix(savedKey.getKeyPrefix());
        response.setStatus(savedKey.getStatus().name());
        response.setCreatedAt(savedKey.getCreatedAt());
        response.setExpiresAt(savedKey.getExpiresAt());

        return response;
    }

    // Get all API keys
    public List<ApiKeyResponseDTO> getApiKeys(
            Long apiId, Long userId) {

        Api api = apiRepository
                .findByApiIdAndUserUserId(apiId, userId)
                .orElseThrow(() ->
                        new RuntimeException("API not found"));

        return apiKeyRepository.findByApiApiId(api.getApiId())
                .stream()
                .map(key -> {

                    ApiKeyResponseDTO response = new ApiKeyResponseDTO();

                    response.setKeyId(key.getKeyId());
                    response.setKeyName(key.getKeyName());
                    response.setKeyPrefix(key.getKeyPrefix());
                    response.setStatus(key.getStatus().name());
                    response.setCreatedAt(key.getCreatedAt());
                    response.setExpiresAt(key.getExpiresAt());

                    response.setApiKey(null);

                    return response;
                })
                .toList();
    }

    // Deactivate API Key
    @Transactional
    public boolean deactivateApiKey(
            Long apiId, Long keyId, Long userId) {

        apiRepository.findByApiIdAndUserUserId(apiId, userId)
                .orElseThrow(() ->
                        new RuntimeException("API not found"));

        ApiKey apiKey = apiKeyRepository.findById(keyId)
                .orElseThrow(() ->
                        new RuntimeException("API key not found"));

        if (!apiKey.getApi().getApiId().equals(apiId)) {
            throw new RuntimeException(
                    "API key does not belong to this API");
        }

        if (apiKey.getStatus() != ApiKey.KeyStatus.ACTIVE) {
            throw new RuntimeException(
                    "Only active API keys can be deactivated");
        }

        apiKey.setStatus(ApiKey.KeyStatus.INACTIVE);

        apiKeyRepository.save(apiKey);

        return true;
    }

    // Activate API Key
    @Transactional
    public boolean activateApiKey(
            Long apiId, Long keyId, Long userId) {

        apiRepository.findByApiIdAndUserUserId(apiId, userId)
                .orElseThrow(() ->
                        new RuntimeException("API not found"));

        ApiKey apiKey = apiKeyRepository.findById(keyId)
                .orElseThrow(() ->
                        new RuntimeException("API key not found"));

        if (!apiKey.getApi().getApiId().equals(apiId)) {
            throw new RuntimeException(
                    "API key does not belong to this API");
        }

        if (apiKey.getStatus() != ApiKey.KeyStatus.INACTIVE) {
            throw new RuntimeException(
                    "Only inactive API keys can be activated");
        }

        if (apiKey.getApi().getStatus() != Api.ApiStatus.ACTIVE) {
            throw new RuntimeException(
                    "Cannot activate key for inactive API");
        }

        if (apiKey.getExpiresAt() != null &&
                !apiKey.getExpiresAt().isAfter(LocalDateTime.now())) {
            throw new RuntimeException("API key has expired");
        }

        apiKey.setStatus(ApiKey.KeyStatus.ACTIVE);

        apiKeyRepository.save(apiKey);

        return true;
    }

    // Revoke API Key
    @Transactional
    public boolean revokeApiKey(
            Long apiId, Long keyId, Long userId) {

        apiRepository.findByApiIdAndUserUserId(apiId, userId)
                .orElseThrow(() ->
                        new RuntimeException("API not found"));

        ApiKey apiKey = apiKeyRepository.findById(keyId)
                .orElseThrow(() ->
                        new RuntimeException("API key not found"));

        if (!apiKey.getApi().getApiId().equals(apiId)) {
            throw new RuntimeException(
                    "API key does not belong to this API");
        }

        if (apiKey.getStatus() == ApiKey.KeyStatus.REVOKED) {
            throw new RuntimeException(
                    "API key is already revoked");
        }

        apiKey.setStatus(ApiKey.KeyStatus.REVOKED);

        apiKeyRepository.save(apiKey);

        return true;
    }

    // Validate API Key
    @Transactional(readOnly = true)
    public boolean validateApiKey(String originalKey) {

        if (originalKey == null || originalKey.isBlank()) {
            return false;
        }

        String keyHash = securityUtil.hashApiKey(originalKey);

        ApiKey apiKey = apiKeyRepository.findByKeyHash(keyHash)
                .orElse(null);

        if (apiKey == null) {
            return false;
        }

        if (apiKey.getStatus() != ApiKey.KeyStatus.ACTIVE) {
            return false;
        }

        if (apiKey.getExpiresAt() != null &&
                !apiKey.getExpiresAt().isAfter(LocalDateTime.now())) {
            return false;
        }

        if (apiKey.getApi().getStatus() != Api.ApiStatus.ACTIVE) {
            return false;
        }

        return true;
    }

    // Validate API Key for a Specific Request
    @Transactional(readOnly = true)
    public boolean validateApiKeyForRequest(
            String originalKey,
            String requestPath,
            String requestMethod) {

        // Reject empty API keys
        if (originalKey == null || originalKey.isBlank()) {
            return false;
        }

        // Hash the received API key
        String keyHash = securityUtil.hashApiKey(originalKey);

        // Find API key using its hash
        ApiKey apiKey = apiKeyRepository.findByKeyHash(keyHash)
                .orElse(null);

        if (apiKey == null) {
            return false;
        }

        // Check API key status
        if (apiKey.getStatus() != ApiKey.KeyStatus.ACTIVE) {
            return false;
        }

        // Check expiry
        if (apiKey.getExpiresAt() != null &&
                !apiKey.getExpiresAt().isAfter(LocalDateTime.now())) {
            return false;
        }

        // Get the API associated with this key
        Api api = apiKey.getApi();

        // Check parent API status
        if (api.getStatus() != Api.ApiStatus.ACTIVE) {
            return false;
        }

        // Check whether requested endpoint matches registered endpoint
        if (!api.getEndpoint().equals(requestPath)) {
            return false;
        }

        // Check whether HTTP method matches
        if (!api.getHttpMethod().name().equalsIgnoreCase(requestMethod)) {
            return false;
        }

        return true;
    }
    @Transactional(readOnly = true)
    public ApiKey findValidApiKeyForRequest(
            String originalKey,
            String requestPath,
            String requestMethod) {

        if (originalKey == null || originalKey.isBlank()) {
            return null;
        }

        String keyHash = securityUtil.hashApiKey(originalKey);

        ApiKey apiKey = apiKeyRepository
                .findByKeyHash(keyHash)
                .orElse(null);

        if (apiKey == null) {
            return null;
        }

        if (apiKey.getStatus() != ApiKey.KeyStatus.ACTIVE) {
            return null;
        }

        if (apiKey.getExpiresAt() != null &&
                !apiKey.getExpiresAt().isAfter(LocalDateTime.now())) {
            return null;
        }

        Api api = apiKey.getApi();

        if (api.getStatus() != Api.ApiStatus.ACTIVE) {
            return null;
        }

        if (!api.getEndpoint().equals(requestPath)) {
            return null;
        }

        if (!api.getHttpMethod().name().equalsIgnoreCase(requestMethod)) {
            return null;
        }

        return apiKey;
    }
}