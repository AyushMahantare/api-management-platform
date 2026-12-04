
package com.apimanagement.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    @PostMapping
    public Map<String, Object> createPayment(
            @RequestBody Map<String, Object> paymentData) {

        return Map.of(
                "success", true,
                "message", "Payment API accessed successfully!",
                "receivedData", paymentData
        );
    }
}
