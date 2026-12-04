
package com.apimanagement.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.apimanagement.entity.ApiUsage;

@Repository
public interface ApiUsageRepository extends JpaRepository<ApiUsage, Long> {

    // Total requests
    long countByApi_User_UserId(Long userId);

    // Successful requests
    long countByApi_User_UserIdAndStatusCodeBetween(
            Long userId, int start, int end);

    // Failed requests
    long countByApi_User_UserIdAndStatusCodeGreaterThanEqual(
            Long userId, int statusCode);

    // Recent logs
    List<ApiUsage> findTop100ByApi_User_UserIdOrderByRequestTimeDesc(
            Long userId);

    // Logs for a particular API
    List<ApiUsage> findTop100ByApi_ApiIdAndApi_User_UserIdOrderByRequestTimeDesc(
            Long apiId, Long userId);

    // Average response time
    @Query("""
            SELECT COALESCE(AVG(u.responseTimeMs), 0)
            FROM ApiUsage u
            WHERE u.api.user.userId = :userId
            """)
    Double findAverageResponseTime(@Param("userId") Long userId);

    // Total requests for a particular API
    long countByApi_ApiIdAndApi_User_UserId(Long apiId, Long userId);

    // Daily analytics
    @Query(value = """
            SELECT DATE(request_time) AS requestDate,
                   COUNT(*) AS totalRequests
            FROM api_usage u
            JOIN apis a ON u.api_id = a.api_id
            WHERE a.user_id = :userId
            GROUP BY DATE(request_time)
            ORDER BY requestDate DESC
            LIMIT 30
            """, nativeQuery = true)
    List<Object[]> getDailyAnalytics(@Param("userId") Long userId);

    // Top 5 most-used APIs
    @Query("""
            SELECT u.api.apiId, u.api.apiName, COUNT(u.usageId)
            FROM ApiUsage u
            WHERE u.api.user.userId = :userId
            GROUP BY u.api.apiId, u.api.apiName
            ORDER BY COUNT(u.usageId) DESC
            """)
    List<Object[]> getTopApis(@Param("userId") Long userId);
}
