package com.hms.client;

import java.util.Map;

import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class NotificationClient {

    private final RestClient restClient;

    public void sendEmail(String to, String subject, String message) {

        Map<String, String> request = Map.of(
                "to", to,
                "subject", subject,
                "message", message
        );

        restClient.post()
                .uri("http://localhost:8081/api/notifications/email")
                .contentType(MediaType.APPLICATION_JSON)
                .body(request)
                .retrieve()
                .toBodilessEntity();
    }
}