# Database Design Document
## Sovan Barik — Premium AI Developer Portfolio

- **Architect:** Senior Database Architect
- **Strategy:** Static-First Foundation with Supabase PostgreSQL Readiness Blueprint

---

## 1. Architectural Justification & Decision

### 1.1 MVP Decision: Static-First Architecture
For the initial release, a remote database is **intentionally bypassed** for public read-only content:
- Projects, skill inventories, education credentials, and work history are authored by the site owner.
- Keeping these in typed TypeScript modules (`src/data/`) ensures zero database latency, complete Git-backed version history, and zero uptime failure points.

### 1.2 Future Expansion: Supabase PostgreSQL Schema
When a private content administration portal or persistent contact message archive is activated, the following normalized schema is provisioned:

```sql
-- Extension enablement
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Contact Inquiries Table
CREATE TABLE contact_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL,
    sender_name VARCHAR(120) NOT NULL,
    sender_email VARCHAR(255) NOT NULL,
    subject VARCHAR(200) NOT NULL,
    message_body TEXT NOT NULL,
    ip_hash VARCHAR(64) NOT NULL,
    status VARCHAR(30) DEFAULT 'unread' CHECK (status IN ('unread', 'replied', 'archived', 'spam')),
    user_agent TEXT
);

-- Index for inquiry triage
CREATE INDEX idx_contact_created_at ON contact_messages(created_at DESC);
CREATE INDEX idx_contact_status ON contact_messages(status);

-- Row Level Security (RLS)
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Anonymous public users can only INSERT messages
CREATE POLICY "Public can submit contact messages"
    ON contact_messages FOR INSERT
    WITH CHECK (true);

-- Only authenticated admin can SELECT or UPDATE messages
CREATE POLICY "Admin can view and manage messages"
    ON contact_messages FOR ALL
    TO authenticated
    USING (auth.jwt() ->> 'role' = 'portfolio_admin');
```
