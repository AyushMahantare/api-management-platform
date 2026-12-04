package com.apimanagement.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.apimanagement.dto.ApiResponse;

@RestController
public class TestController {

    @GetMapping("/api/test")
    public String test() {
        return "API Management Platform is running!";
    }

    @GetMapping("/api/status")
    public ApiResponse getStatus() {

        return new ApiResponse(
            true,
            "API Management Platform is running successfully",
            "Application Status: UP"
        );
    }
}