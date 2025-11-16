# Malicious Website Detector - Backend

This is a Spring Boot application that exposes a single endpoint:

POST /api/scan
Content-Type: application/json
Body: { "url": "https://example.com" }

Response: JSON with fields:
- url
- riskScore (0.0 - 1.0)
- malicious (boolean)
- explanation (string)

Run:
1. Install Java 17+ and Maven.
2. From this folder run:
   mvn clean install
   mvn spring-boot:run

The server listens on port 8081 by default.
