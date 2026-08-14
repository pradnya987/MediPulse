package com.hms.notification.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import com.hms.notification.dto.EmailNotificationRequest;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final JavaMailSender mailSender;

    public String sendEmail(EmailNotificationRequest request) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setFrom("spradnya1970@gmail.com");
        message.setTo(request.getTo());
        message.setSubject(request.getSubject());
        message.setText(request.getMessage());

        mailSender.send(message);

        System.out.println("-----------------------------------");
        System.out.println("EMAIL SENT SUCCESSFULLY");
        System.out.println("-----------------------------------");
        System.out.println("To      : " + request.getTo());
        System.out.println("Subject : " + request.getSubject());
        System.out.println("-----------------------------------");

        return "Email sent successfully.";
    }
}