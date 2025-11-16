package com.example.maliciousdetector.controller;

import com.example.maliciousdetector.service.ScannerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/scan")
public class ScanController {

    @Autowired
    private ScannerService scannerService;

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE, produces = MediaType.APPLICATION_JSON_VALUE)
    public Map<String, Object> scan(@RequestBody Map<String, String> body) {
        String url = body.getOrDefault("url", "");
        double risk = scannerService.scoreUrl(url);
        Map<String, Object> resp = new HashMap<>();
        resp.put("url", url);
        resp.put("riskScore", Math.round(risk * 100.0) / 100.0);
        resp.put("malicious", risk >= 0.5);
        resp.put("explanation", explain(url, risk));
        return resp;
    }

    private String explain(String url, double risk) {
        if (url == null || url.trim().isEmpty()) return "No URL provided";
        String u = url.toLowerCase();
        StringBuilder sb = new StringBuilder();
        if (u.length() > 75) sb.append("Long URL; ");
        if (u.contains("@") || u.contains("%")) sb.append("Contains suspicious characters; ");
        if (u.contains("login") || u.contains("verify") || u.contains("secure")) sb.append("Contains login/verify tokens; ");
        if (risk >= 0.5) sb.append("Likely malicious according to heuristic.");
        else sb.append("Appears low risk by heuristic.");
        return sb.toString();
    }
}
