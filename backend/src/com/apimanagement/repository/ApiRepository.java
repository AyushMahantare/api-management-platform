package com.apimanagement.repository;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.apimanagement.entity.Api;
import java.util.Optional;
import com.apimanagement.entity.Api;
@Repository
public interface ApiRepository extends JpaRepository<Api, Long> {

    List<Api> findByUserUserId(Long userId);
    Optional<Api> findByApiIdAndUserUserId(Long apiId, Long userId);

    Optional<Api> findByEndpointAndHttpMethod(
            String endpoint,
            Api.HttpMethod httpMethod
    );
}