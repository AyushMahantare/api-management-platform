package com.apimanagement.service;

import org.springframework.stereotype.Service;

import com.apimanagement.entity.ApiUsage;
import com.apimanagement.repository.ApiUsageRepository;

@Service
public class ApiUsageService {

    private final ApiUsageRepository apiUsageRepository;

    public ApiUsageService(ApiUsageRepository apiUsageRepository) {
        this.apiUsageRepository = apiUsageRepository;
    }

    public ApiUsage saveUsage(ApiUsage usage) {
        return apiUsageRepository.save(usage);
    }
}