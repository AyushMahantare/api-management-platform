
package com.apimanagement.service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.apimanagement.repository.ApiUsageRepository;

@Service
public class AnalyticsService {

    private final ApiUsageRepository apiUsageRepository;

    public AnalyticsService(ApiUsageRepository apiUsageRepository) {
        this.apiUsageRepository = apiUsageRepository;
    }

    // Overall analytics
    public Map<String, Object> getOverview(Long userId) {

        Map<String, Object> result = new LinkedHashMap<>();

        result.put("totalRequests",
                apiUsageRepository.countByApi_User_UserId(userId));

        result.put("successfulRequests",
                apiUsageRepository
                        .countByApi_User_UserIdAndStatusCodeBetween(
                                userId, 200, 299));

        result.put("failedRequests",
                apiUsageRepository
                        .countByApi_User_UserIdAndStatusCodeGreaterThanEqual(
                                userId, 400));

        result.put("averageResponseTimeMs",
                apiUsageRepository.findAverageResponseTime(userId));

        return result;
    }

    // Individual API analytics
    public Map<String, Object> getApiAnalytics(Long apiId, Long userId) {

        Map<String, Object> result = new LinkedHashMap<>();

        result.put("apiId", apiId);
        result.put("totalRequests",
                apiUsageRepository
                        .countByApi_ApiIdAndApi_User_UserId(apiId, userId));

        return result;
    }

    // Latest 100 logs
    @Transactional(readOnly = true)
    public List<Map<String, Object>> getLogs(Long userId) {

        return apiUsageRepository
                .findTop100ByApi_User_UserIdOrderByRequestTimeDesc(userId)
                .stream()
                .map(usage -> {

                    Map<String, Object> log = new LinkedHashMap<>();

                    log.put("usageId", usage.getUsageId());
                    log.put("apiId", usage.getApi().getApiId());
                    log.put("endpoint", usage.getEndpoint());
                    log.put("httpMethod", usage.getHttpMethod());
                    log.put("statusCode", usage.getStatusCode());
                    log.put("responseTimeMs", usage.getResponseTimeMs());
                    log.put("requestTime", usage.getRequestTime());

                    return log;
                })
                .toList();
    }

    // Logs for a particular API
    @Transactional(readOnly = true)
    public List<Map<String, Object>> getApiLogs(Long apiId, Long userId) {

        return apiUsageRepository
                .findTop100ByApi_ApiIdAndApi_User_UserIdOrderByRequestTimeDesc(
                        apiId, userId)
                .stream()
                .map(usage -> {

                    Map<String, Object> log = new LinkedHashMap<>();

                    log.put("usageId", usage.getUsageId());
                    log.put("apiId", usage.getApi().getApiId());
                    log.put("endpoint", usage.getEndpoint());
                    log.put("httpMethod", usage.getHttpMethod());
                    log.put("statusCode", usage.getStatusCode());
                    log.put("responseTimeMs", usage.getResponseTimeMs());
                    log.put("requestTime", usage.getRequestTime());

                    return log;
                })
                .toList();
    }

    // Daily analytics
    public List<Map<String, Object>> getDailyAnalytics(Long userId) {

        List<Object[]> rows =
                apiUsageRepository.getDailyAnalytics(userId);

        List<Map<String, Object>> result = new ArrayList<>();

        for (Object[] row : rows) {

            Map<String, Object> dailyData = new LinkedHashMap<>();

            dailyData.put("date", row[0].toString());
            dailyData.put("totalRequests", row[1]);

            result.add(dailyData);
        }

        return result;
    }

    // Top 5 most-used APIs
    public List<Map<String, Object>> getTopApis(Long userId) {

        List<Object[]> rows = apiUsageRepository.getTopApis(userId);

        List<Map<String, Object>> result = new ArrayList<>();

        for (Object[] row : rows.stream().limit(5).toList()) {

            Map<String, Object> apiData = new LinkedHashMap<>();

            apiData.put("apiId", row[0]);
            apiData.put("apiName", row[1]);
            apiData.put("totalRequests", row[2]);

            result.add(apiData);
        }

        return result;
    }
}
