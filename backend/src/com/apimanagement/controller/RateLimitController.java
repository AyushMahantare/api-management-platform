package com.apimanagement.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import com.apimanagement.dto.ApiResponse;
import com.apimanagement.dto.RateLimitUpdateDTO;
import com.apimanagement.entity.Api;
import com.apimanagement.entity.User;
import com.apimanagement.repository.UserRepository;
import com.apimanagement.service.ApiService;


import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/rate-limits")
@Validated
public class RateLimitController {

    private final ApiService apiService;
    private final UserRepository userRepository;

    public RateLimitController(
            ApiService apiService,
            UserRepository userRepository) {

        this.apiService = apiService;
        this.userRepository = userRepository;
    }

    // Get rate limits for all APIs belonging to the logged-in user
    @GetMapping
    public ResponseEntity<ApiResponse> getRateLimits(
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponse(false, "User not found", null));
        }

        List<Api> apis = apiService.getUserApis(user.getUserId());

        List<Map<String, Object>> data = apis.stream()
                .filter(api -> api.getStatus() == Api.ApiStatus.ACTIVE)
                .map(api -> {
                    Map<String, Object> item = new HashMap<>();
                    item.put("apiId", api.getApiId());
                    item.put("apiName", api.getApiName());
                    item.put("endpoint", api.getEndpoint());
                    item.put("httpMethod", api.getHttpMethod());
                    item.put("rateLimit", api.getRateLimit());
                    item.put("status", api.getStatus());
                    return item;
                })
                .collect(Collectors.toList());

        return ResponseEntity.ok(
                new ApiResponse(true, "Rate limits retrieved successfully!", data));
    }

    // Update the rate limit of a particular API
    @PutMapping("/{apiId}")
    public ResponseEntity<ApiResponse> updateRateLimit(
            @PathVariable Long apiId,
            @Valid @RequestBody RateLimitUpdateDTO request,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email);

        if (user == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponse(false, "User not found", null));
        }

        Api updatedApi = apiService.updateRateLimit(
                apiId,
                user.getUserId(),
                request.getRateLimit()
        );

        if (updatedApi == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponse(false, "Active API not found!", null));
        }

        Map<String, Object> data = new HashMap<>();

        data.put("apiId", updatedApi.getApiId());
        data.put("apiName", updatedApi.getApiName());
        data.put("rateLimit", updatedApi.getRateLimit());

        return ResponseEntity.ok(
                new ApiResponse(
                        true,
                        "Rate limit updated successfully!",
                        data
                )
        );
    }
}