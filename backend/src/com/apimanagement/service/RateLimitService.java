package com.apimanagement.service;

import java.util.concurrent.TimeUnit;

import org.springframework.stereotype.Service;

import com.apimanagement.entity.Api;
import com.apimanagement.repository.ApiRepository;
import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;

@Service
public class RateLimitService {

    private static final long WINDOW_MS = 60_000;

    private final ApiRepository apiRepository;

    private final Cache<String, Bucket> cache = Caffeine.newBuilder()
            .expireAfterWrite(2, TimeUnit.MINUTES)
            .maximumSize(10_000)
            .build();

    public RateLimitService(ApiRepository apiRepository) {
        this.apiRepository = apiRepository;
    }

    public record RateLimitResult(
            boolean allowed,
            int limit,
            int remaining,
            long resetAfterSeconds) {
    }

    private static class Bucket {
        long startTime;
        int count;

        Bucket(long startTime) {
            this.startTime = startTime;
            this.count = 0;
        }
    }

    public RateLimitResult checkLimit(Long keyId, Long apiId) {

        // Fetch the API's configured rate limit
        Api api = apiRepository.findById(apiId)
                .orElseThrow(() ->
                        new RuntimeException("API not found"));

        int requestLimit = api.getRateLimit();

        String cacheKey = keyId.toString();
        long now = System.currentTimeMillis();

        Bucket bucket = cache.asMap().compute(cacheKey, (key, existing) -> {

            if (existing == null ||
                    now - existing.startTime >= WINDOW_MS) {

                existing = new Bucket(now);
            }

            existing.count++;
            return existing;
        });

        int remaining = Math.max(0, requestLimit - bucket.count);

        long elapsed = now - bucket.startTime;

        long resetAfter = Math.max(
                0,
                (WINDOW_MS - elapsed + 999) / 1000
        );

        return new RateLimitResult(
                bucket.count <= requestLimit,
                requestLimit,
                remaining,
                resetAfter
        );
    }
}