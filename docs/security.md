# Security & Threat Assessment
## Sovan Barik — Premium AI Developer Portfolio

- **Role:** Application Security Lead
- **Security Posture:** Zero-Trust Client Surface, Least Privilege Backend

---

## 1. Threat Modeling (STRIDE)

| Threat Type | Potential Vector | Mitigation Implemented |
|---|---|---|
| **Spoofing** | Forging sender identity in contact form | Email format validation, honeypot spam detection, IP hashing |
| **Tampering** | Injecting malicious XSS scripts into message inputs | Server-side HTML entity sanitization, stripping tags, length bounds |
| **Repudiation** | Inability to audit abuse or rate limits | Structured secure server-side logging without storing sensitive PII |
| **Information Disclosure** | Exposing API keys or database tokens in client bundles | Strict separation of `NEXT_PUBLIC_` vs server-only secrets; audited client build |
| **Denial of Service** | Automated bots flooding `/api/contact` | In-memory token-bucket / sliding window rate limiting (3 requests / 10 min) |
| **Elevation of Privilege** | Unauthenticated users accessing admin capabilities | Complete absence of public admin routes in MVP; strict token gate if added |

---

## 2. HTTP Security Headers

Recommended security headers configured via `next.config.ts`:
- `Content-Security-Policy`: Disallows untrusted script execution.
- `X-Frame-Options: DENY`: Prevents clickjacking attacks.
- `X-Content-Type-Options: nosniff`: Prevents MIME-sniffing exploits.
- `Referrer-Policy: strict-origin-when-cross-origin`: Restricts leak of referrer URLs.
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`: Disables unused browser hardware APIs.
