package com.example.maliciousdetector.service;

import org.springframework.stereotype.Service;

@Service
public class ScannerService {

    public double scoreUrl(String url) {
        if (url == null || url.trim().isEmpty()) return 0.0;
        String u = url.trim().toLowerCase();
        double score = 0.0;
        if (u.length() > 75) score += 0.25;
        if (u.length() > 120) score += 0.15;
        String[] tokens = new String[] {"@", "%", "login", "verify", "secure", "bank", "update", "confirm", "signin", "account", "password"};
        for (String t : tokens) {
            if (u.contains(t)) score += 0.08;
        }
        if (u.matches(".*\\d+\\..*")) score += 0.05;
        if (u.contains("?") && u.indexOf('?') < u.length() - 20 && u.contains("=")) score += 0.05;
        return Math.min(1.0, score);
    }
}
