# Model Context Protocol (MCP) Integration Blueprint
## Sovan Barik — Premium AI Developer Portfolio

---

## 1. Overview & Architectural Role

The Model Context Protocol (MCP) allows AI assistants and developer tools to securely read structured context from the portfolio codebase and project metadata.

### 1.1 Use Cases Evaluated
1. **Portfolio Metadata Query Tool:** Allows AI assistants to inspect Sovan Barik's verified projects, technical stack, skills, and certifications directly.
2. **Automated Resume Exporter:** Generates tailored CV summaries from typed portfolio datasets for specific job descriptions.
3. **Internal Content Sync:** Synchronizes local markdown case studies with deployment pipelines.

---

## 2. Server Implementation Protocol

When provisioned as a standalone CLI or server:
```json
{
  "name": "sovan-portfolio-mcp",
  "version": "1.0.0",
  "tools": [
    {
      "name": "get_projects",
      "description": "Returns list of verified AI/ML and Full-Stack projects with tech stacks and links."
    },
    {
      "name": "get_skills",
      "description": "Returns verified technical skill inventory across AI/ML, Vision, NLP, and Full-Stack."
    },
    {
      "name": "get_bio",
      "description": "Returns professional summary, headline, and contact links for Sovan Barik."
    }
  ]
}
```
All MCP tools enforce read-only semantics for public data and require bearer token authentication for any mutation capabilities.
