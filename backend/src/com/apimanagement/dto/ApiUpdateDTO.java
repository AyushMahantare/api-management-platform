package com.apimanagement.dto;

import com.apimanagement.entity.Api;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class ApiUpdateDTO {

    @NotBlank(message = "API name is required")
    @Size(max = 100)
    private String apiName;

    @Size(max = 500)
    private String description;

    @NotBlank(message = "Endpoint is required")
    private String endpoint;

    @NotNull(message = "HTTP method is required")
    private Api.HttpMethod httpMethod;

    public String getApiName() {
        return apiName;
    }

    public void setApiName(String apiName) {
        this.apiName = apiName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getEndpoint() {
        return endpoint;
    }

    public void setEndpoint(String endpoint) {
        this.endpoint = endpoint;
    }

    public Api.HttpMethod getHttpMethod() {
        return httpMethod;
    }

    public void setHttpMethod(Api.HttpMethod httpMethod) {
        this.httpMethod = httpMethod;
    }
}