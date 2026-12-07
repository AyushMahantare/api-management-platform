package com.apimanagement.security;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.web.util.ContentCachingResponseWrapper;

import com.apimanagement.entity.Api;
import com.apimanagement.entity.ApiKey;
import com.apimanagement.entity.ApiUsage;
import com.apimanagement.repository.ApiRepository;
import com.apimanagement.service.ApiKeyService;
import com.apimanagement.service.ApiUsageService;
import com.apimanagement.service.RateLimitService;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class ApiKeyAuthenticationFilter extends OncePerRequestFilter {

    private final ApiKeyService apiKeyService;
    private final ApiUsageService apiUsageService;
    private final ApiRepository apiRepository;
    private final RateLimitService rateLimitService;

    public ApiKeyAuthenticationFilter(
            ApiKeyService apiKeyService,
            ApiUsageService apiUsageService,
            ApiRepository apiRepository,
            RateLimitService rateLimitService) {

        this.apiKeyService = apiKeyService;
        this.apiUsageService = apiUsageService;
        this.apiRepository = apiRepository;
        this.rateLimitService = rateLimitService;
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {

        String path = request.getRequestURI();

        // Skip CORS preflight requests
        if (HttpMethod.OPTIONS.matches(request.getMethod())) {
            return true;
        }

        // Skip public endpoints
        return path.equals("/api/status")
                || path.equals("/api/test")
                || path.equals("/api/users/register")
                || path.equals("/api/users/login")
                || path.startsWith("/swagger-ui/")
                || path.equals("/swagger-ui.html")
                || path.startsWith("/v3/api-docs/");
    }
    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        String path = request.getRequestURI();
        String method = request.getMethod();
        String apiKey = request.getHeader("X-API-KEY");

        // Find registered API
        Optional<Api> registeredApi =
                apiRepository.findByEndpointAndHttpMethod(
                        path, Api.HttpMethod.valueOf(method));

        if (registeredApi.isEmpty()) {
            filterChain.doFilter(request, response);
            return;
        }

        Api api = registeredApi.get();

        long startTime = System.currentTimeMillis();

        // Step 1: Validate API key
        ApiKey validApiKey = apiKeyService.findValidApiKeyForRequest(
                apiKey, path, method);

        if (validApiKey == null) {

            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");

            response.getWriter().write(
                "{\"success\":false,\"message\":\"Invalid or missing API key\"}");

            saveUsage(api, null, path, method, 401,
                    System.currentTimeMillis() - startTime);

            return;
        }

        // Step 2: Check rate limit
        RateLimitService.RateLimitResult limitResult =
                rateLimitService.checkLimit(
                        validApiKey.getKeyId(),
                        api.getApiId()
                );

        // Add rate limit headers
        response.setHeader("X-Rate-Limit-Limit",
                String.valueOf(limitResult.limit()));

        response.setHeader("X-Rate-Limit-Remaining",
                String.valueOf(limitResult.remaining()));

        response.setHeader("X-Rate-Limit-Reset",
                String.valueOf(limitResult.resetAfterSeconds()));

        // Reject request if limit exceeded
        if (!limitResult.allowed()) {

            response.setStatus(429);
            response.setContentType("application/json");

            response.getWriter().write(
                "{\"success\":false,\"message\":\"Rate limit exceeded. Try again later.\"}");

            saveUsage(
                    api,
                    validApiKey,
                    path,
                    method,
                    429,
                    System.currentTimeMillis() - startTime
            );

            return;
        }

        // Step 3: Authenticate API client
        UsernamePasswordAuthenticationToken authentication =
                new UsernamePasswordAuthenticationToken(
                        "API_CLIENT",
                        null,
                        List.of(new SimpleGrantedAuthority("ROLE_API_CLIENT")));

        SecurityContextHolder.getContext().setAuthentication(authentication);

        // Step 4: Process request and capture response
        ContentCachingResponseWrapper wrappedResponse =
                new ContentCachingResponseWrapper(response);

        try {

            filterChain.doFilter(request, wrappedResponse);

        } finally {

            long responseTime =
                    System.currentTimeMillis() - startTime;

            // Step 5: Save API usage
            saveUsage(
                    api,
                    validApiKey,
                    path,
                    method,
                    wrappedResponse.getStatus(),
                    responseTime
            );

            wrappedResponse.copyBodyToResponse();

            SecurityContextHolder.clearContext();
        }
    }

    // Save API usage in database
    private void saveUsage(
            Api api,
            ApiKey apiKey,
            String endpoint,
            String method,
            int statusCode,
            long responseTime) {

        try {

            ApiUsage usage = new ApiUsage();

            usage.setApi(api);
            usage.setApiKey(apiKey);
            usage.setEndpoint(endpoint);
            usage.setHttpMethod(method);
            usage.setStatusCode(statusCode);
            usage.setResponseTimeMs(responseTime);

            apiUsageService.saveUsage(usage);

        } catch (Exception e) {

            System.err.println(
                    "Usage tracking failed: " + e.getMessage());
        }
    }
}