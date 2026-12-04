
package com.apimanagement.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.apimanagement.entity.User;
import com.apimanagement.repository.UserRepository;
import com.apimanagement.service.AnalyticsService;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    private final AnalyticsService analyticsService;
    private final UserRepository userRepository;

    public AnalyticsController(
            AnalyticsService analyticsService,
            UserRepository userRepository) {

        this.analyticsService = analyticsService;
        this.userRepository = userRepository;
    }

    // Get logged-in user ID
    private Long getUserId(Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName());

        if (user == null) {
            throw new RuntimeException("User not found");
        }

        return user.getUserId();
    }

    // 1. Overall analytics
    @GetMapping("/overview")
    public ResponseEntity<Map<String, Object>> getOverview(
            Authentication authentication) {

        Long userId = getUserId(authentication);

        return ResponseEntity.ok(
                analyticsService.getOverview(userId));
    }

    // 2. Analytics for a particular API
    @GetMapping("/{apiId}")
    public ResponseEntity<Map<String, Object>> getApiAnalytics(
            @PathVariable Long apiId,
            Authentication authentication) {

        Long userId = getUserId(authentication);

        return ResponseEntity.ok(
                analyticsService.getApiAnalytics(apiId, userId));
    }

    // 3. Recent request logs
    @GetMapping("/logs")
    public ResponseEntity<List<Map<String, Object>>> getLogs(
            Authentication authentication) {

        Long userId = getUserId(authentication);

        return ResponseEntity.ok(
                analyticsService.getLogs(userId));
    }

    // 4. Logs for a particular API
    @GetMapping("/{apiId}/logs")
    public ResponseEntity<List<Map<String, Object>>> getApiLogs(
            @PathVariable Long apiId,
            Authentication authentication) {

        Long userId = getUserId(authentication);

        return ResponseEntity.ok(
                analyticsService.getApiLogs(apiId, userId));
    }
 // Daily analytics
    @GetMapping("/daily")
    public ResponseEntity<?> getDailyAnalytics(Authentication authentication) {

        Long userId = getUserId(authentication);

        return ResponseEntity.ok(
                analyticsService.getDailyAnalytics(userId)
        );
    }

    // Top 5 most-used APIs
    @GetMapping("/top-apis")
    public ResponseEntity<?> getTopApis(Authentication authentication) {

        Long userId = getUserId(authentication);

        return ResponseEntity.ok(
                analyticsService.getTopApis(userId)
        );
    }
}
