package com.hms.service;

import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.Utils;

@Service
public class RazorpayService {

    private final RazorpayClient razorpayClient;

    @Value("${razorpay.key.secret}")
    private String razorpayKeySecret;

    public RazorpayService(
            @Value("${razorpay.key.id}") String keyId,
            @Value("${razorpay.key.secret}") String keySecret)
            throws Exception {

        this.razorpayClient =
                new RazorpayClient(keyId, keySecret);
    }

    public String createOrder(Double amount, String receipt)
            throws Exception {

        JSONObject orderRequest = new JSONObject();

        int amountInPaise =
                (int) Math.round(amount * 100);

        orderRequest.put("amount", amountInPaise);
        orderRequest.put("currency", "INR");
        orderRequest.put("receipt", receipt);

        Order order =
                razorpayClient.orders.create(orderRequest);

        return order.get("id");
    }

    public boolean verifyPayment(
            String orderId,
            String paymentId,
            String signature) {

        try {

            JSONObject attributes = new JSONObject();

            attributes.put(
                    "razorpay_order_id",
                    orderId);

            attributes.put(
                    "razorpay_payment_id",
                    paymentId);

            attributes.put(
                    "razorpay_signature",
                    signature);

            return Utils.verifyPaymentSignature(
                    attributes,
                    razorpayKeySecret);

        } catch (Exception e) {

            return false;
        }
    }
}