package com.apimanagement.controller;

import java.util.Map;
import org.springframework.web.bind.annotation.PutMapping;
import com.apimanagement.dto.ApiUpdateDTO;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.DeleteMapping;
import jakarta.validation.Valid;

import com.apimanagement.dto.ApiRegistrationDTO;
import com.apimanagement.dto.ApiResponse;
import com.apimanagement.entity.Api;
import com.apimanagement.entity.User;
import com.apimanagement.repository.UserRepository;
import com.apimanagement.service.ApiService;
import java.util.List;
import java.util.stream.Collectors;
@RestController
@RequestMapping("/api/apis")
@Validated
public class ApiController {

    private final ApiService apiService;
    private final UserRepository userRepository;

    public ApiController(ApiService apiService, UserRepository userRepository) {
        this.apiService = apiService;
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse> registerApi(
            @Valid @RequestBody ApiRegistrationDTO request,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email);

        if (user == null) {
            ApiResponse response = new ApiResponse(
                    false,
                    "User not found",
                    null
            );

            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }

        Api api = apiService.registerApi(request, user);

        Map<String, Object> apiData = Map.of(
                "apiId", api.getApiId(),
                "apiName", api.getApiName(),
                "description", api.getDescription() == null ? "" : api.getDescription(),
                "endpoint", api.getEndpoint(),
                "httpMethod", api.getHttpMethod(),
                "status", api.getStatus(),
                "createdAt", api.getCreatedAt()
        );

        ApiResponse response = new ApiResponse(
                true,
                "API registered successfully!",
                apiData
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    @GetMapping("/my-apis")
    public ResponseEntity<ApiResponse> getMyApis(Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email);

        List<Api> apis = apiService.getUserApis(user.getUserId());

        List<Map<String, Object>> apiData = apis.stream()
                .map(api -> Map.<String, Object>of(
                        "apiId", api.getApiId(),
                        "apiName", api.getApiName(),
                        "description", api.getDescription() == null ? "" : api.getDescription(),
                        "endpoint", api.getEndpoint(),
                        "httpMethod", api.getHttpMethod(),
                        "status", api.getStatus(),
                        "createdAt", api.getCreatedAt()
                ))
                .collect(Collectors.toList());

        ApiResponse response = new ApiResponse(
                true,
                "Your APIs retrieved successfully!",
                apiData
        );

        return ResponseEntity.ok(response);
    }
    @GetMapping("/{apiId}")
    public ResponseEntity<ApiResponse> getApiById(
            @PathVariable Long apiId,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email);

        Api api = apiService.getApiById(apiId, user.getUserId());

        if (api == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponse(false, "API not found!", null));
        }

        Map<String, Object> data = new java.util.HashMap<>();

        data.put("apiId", api.getApiId());
        data.put("apiName", api.getApiName());
        data.put("description", api.getDescription());
        data.put("endpoint", api.getEndpoint());
        data.put("httpMethod", api.getHttpMethod());
        data.put("status", api.getStatus());
        data.put("createdAt", api.getCreatedAt());

        return ResponseEntity.ok(
                new ApiResponse(true, "API retrieved successfully!", data)
        );
    }
    @PutMapping("/{apiId}")
    public ResponseEntity<ApiResponse> updateApi(
            @PathVariable Long apiId,
            @Valid @RequestBody ApiUpdateDTO request,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email);

        Api updatedApi = apiService.updateApi(
                apiId, user.getUserId(), request);

        if (updatedApi == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponse(false, "API not found!", null));
        }

        Map<String, Object> data = new java.util.HashMap<>();

        data.put("apiId", updatedApi.getApiId());
        data.put("apiName", updatedApi.getApiName());
        data.put("description", updatedApi.getDescription());
        data.put("endpoint", updatedApi.getEndpoint());
        data.put("httpMethod", updatedApi.getHttpMethod());
        data.put("status", updatedApi.getStatus());
        data.put("createdAt", updatedApi.getCreatedAt());

        return ResponseEntity.ok(
                new ApiResponse(true, "API updated successfully!", data)
        );
    }
    @DeleteMapping("/{apiId}")
    public ResponseEntity<ApiResponse> deleteApi(
            @PathVariable Long apiId,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userRepository.findByEmail(email);

        boolean deleted = apiService.deleteApi(
                apiId, user.getUserId());

        if (!deleted) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponse(false, "API not found!", null));
        }

        return ResponseEntity.ok(
                new ApiResponse(true, "API deleted successfully!", null)
        );
    }
}