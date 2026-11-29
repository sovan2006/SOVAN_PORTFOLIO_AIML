# API Documentation
## Sovan Barik — Premium AI Developer Portfolio

- **Protocol:** HTTPS REST
- **Base Route:** `/api`
- **Specification Format:** OpenAPI 3.1 compatible

---

## 1. POST /api/contact

### 1.1 Overview
Handles contact inquiries sent through the website contact form. Validates required fields, enforces string bounds, strips HTML tags to prevent XSS, checks a rate-limiting sliding window based on client IP hash, and triggers an email notification (or securely logs in local environment).

### 1.2 Request Specification
- **Method:** `POST`
- **Path:** `/api/contact`
- **Headers:** `Content-Type: application/json`

#### Request Body Schema
```json
{
  "name": "string (min 2, max 100 chars)",
  "email": "string (valid email format, max 255 chars)",
  "subject": "string (min 3, max 200 chars)",
  "message": "string (min 10, max 3000 chars)",
  "honeypot": "string (optional spam trap, must be empty)"
}
```

### 1.3 Response Codes
- `200 OK`: Message received and processed successfully.
  ```json
  {
    "success": true,
    "message": "Thank you for reaching out! Your message has been received."
  }
  ```
- `400 Bad Request`: Payload validation failed or honeypot field filled.
  ```json
  {
    "success": false,
    "error": "Validation failed: Invalid email address or message length too short."
  }
  ```
- `429 Too Many Requests`: Rate limit exceeded (more than 3 submissions per 10 minutes per IP).
  ```json
  {
    "success": false,
    "error": "Too many requests. Please wait before submitting another message."
  }
  ```
- `500 Internal Server Error`: Generic internal error (no internal stack traces exposed to client).
  ```json
  {
    "success": false,
    "error": "Unable to deliver message at this time. Please reach out via email directly."
  }
  ```
