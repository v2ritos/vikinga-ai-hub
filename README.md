# Vikinga AI Hub

Developed by Vikinga Digital Agency. A private multi-company operations console for agencies, designed to keep each client’s subscription registry, permissions, CRM and operational records independent. Version 0.1 is an administrative MVP, not a live connector or autonomous agent.

## Present capabilities
- Tenant-scoped client and record storage (D1), authenticated owner identity and per-client authorization checks.
- Client profiles, tasks, handover records, module catalog and subscription/fee registers.
- Basic CRM with manual, source-attributed leads and consent notes.
- Manual invoices, receipts and actual costs; no charge, ad purchase or message sending.
- Client-level JSON export for handover. No client credentials or secrets in records.

## Architecture and roadmap
One agency operator manages many client-owned environments. Each client's grants and resources are scoped to its own account; no password sharing. Connection adapters require platform-specific OAuth or API service credentials stored server-side, scopes, revocation, and audit. The API for model inference is billed independently of ChatGPT subscriptions; the Hub cannot administratively control arbitrary ChatGPT consumer subscriptions via the OpenAI API. Web, ecommerce, CRM, social, ads, SEO, and analytics modules enable independently as authorized. Direct integration requires official vendor access.

Lead ingestion roadmap: dedicated per-tenant webhook configuration; authenticate each delivery, resolve provider account ID to exactly one tenant, replay-safe unique external lead IDs, deduplication, consent and provenance. Receive only legitimately supplied fields, campaign/ad/form IDs and source; never infer a social identity or scrape personal inboxes. Provider tokens are never exposed to the browser or committed to Git. CRM exports require client ownership and authorization. Real outbound actions must have separate approvals, budgets, audit and idempotency.

The private deployment uses Sites authentication. For another environment, replace the authentication adapter with trusted server-side verified identity before deployment; do not trust caller-supplied identity headers. Configure a D1 binding and apply schema migrations before running. The public source must omit project IDs, private URLs, secrets, credentials, and real client records. This project contains no client seed data.

## Source release
This public repository is the implementation core of the version hosted privately by Vikinga. It is not a standalone production deployment: the host-specific build adapter, project identity and credentials are intentionally omitted. The original owner-private environment supplies the verified identity and D1 runtime. Consumers must implement trusted identity and database adapters and run security/integration tests before deployment. No client data, live credentials, private deployment identifiers or URLs are included. No software license is specified at this stage.


## Version 0.2 — Agency agent configuration

Each client can configure independent agents using editable templates for paid media, CRM, SEO, social/content, ecommerce, web and analytics. Agent configuration includes the objective, instructions, KPI, planned provider/model, manual/scheduled/event trigger, proposed autonomy, selected module IDs, proposed spending limit and human escalation rule. The backend verifies that selected module records belong to the same client and authenticated agency. Every external action requires approval. This release does **not** execute the agent, ingest live data, send messages or place advertising spend. A future execution engine must verify actual connector scopes, approval version, provider-level budget, reliable spend, idempotency and audit before each external operation.
