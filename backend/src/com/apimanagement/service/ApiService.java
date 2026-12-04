package com.apimanagement.service;

import org.springframework.stereotype.Service;
import com.apimanagement.dto.ApiUpdateDTO;
import com.apimanagement.dto.ApiRegistrationDTO;
import com.apimanagement.entity.Api;
import com.apimanagement.entity.User;
import com.apimanagement.repository.ApiRepository;

import java.util.List;

@Service
public class ApiService {

    private final ApiRepository apiRepository;

    public ApiService(ApiRepository apiRepository) {
        this.apiRepository = apiRepository;
    }

    public Api registerApi(ApiRegistrationDTO request, User user) {

        Api api = new Api();

        api.setApiName(request.getApiName());
        api.setDescription(request.getDescription());
        api.setEndpoint(request.getEndpoint());
        api.setHttpMethod(request.getHttpMethod());
        api.setUser(user);

        return apiRepository.save(api);
    }

    public List<Api> getUserApis(Long userId) {
        return apiRepository.findByUserUserId(userId);
    }

    // Get a specific API by ID
    public Api getApiById(Long apiId, Long userId) {
        return apiRepository
                .findByApiIdAndUserUserId(apiId, userId)
                .orElse(null);
    }
    public Api updateApi(Long apiId, Long userId, ApiUpdateDTO request) {

        Api api = apiRepository
                .findByApiIdAndUserUserId(apiId, userId)
                .orElse(null);

        if (api == null) {
            return null;
        }

        api.setApiName(request.getApiName());
        api.setDescription(request.getDescription());
        api.setEndpoint(request.getEndpoint());
        api.setHttpMethod(request.getHttpMethod());

        return apiRepository.save(api);
    }
    public boolean deleteApi(Long apiId, Long userId) {

        Api api = apiRepository
                .findByApiIdAndUserUserId(apiId, userId)
                .orElse(null);

        if (api == null) {
            return false;
        }

        api.setStatus(Api.ApiStatus.INACTIVE);

        apiRepository.save(api);

        return true;
    }
    public Api updateRateLimit(Long apiId, Long userId, Integer rateLimit) {

        Api api = apiRepository
                .findByApiIdAndUserUserId(apiId, userId)
                .orElse(null);

        if (api == null || api.getStatus() != Api.ApiStatus.ACTIVE) {
            return null;
        }

        api.setRateLimit(rateLimit);

        return apiRepository.save(api);
    }
}