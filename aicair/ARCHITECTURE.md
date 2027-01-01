# AI CAIR Architecture
1. USER INTERFACE — Dashboard, Chat, Agent Builder, Admin.
2. API GATEWAY & AUTHENTICATION — REST routing, bearer authentication, tenant identity and origin allowlist.
3. AI ORCHESTRATION ENGINE — request dispatch and controlled workflow definitions; tool execution is deny-by-default until allowlisted.
4. AI MODEL ENGINE — OpenAI-compatible chat-completions adapter; provider credentials remain server-side.
5. AGENT ENGINE — tenant-scoped agent registry and instructions.
6. KNOWLEDGE ENGINE — document ingestion, deterministic chunking and lexical retrieval; semantic embeddings/vector DB are extension points.
7. DATA ENGINE — persistent JSON starter store with tenant-scoped records.
8. OPERATIONS & GOVERNANCE — health, audit events, evaluation and security controls.

Cross-cutting controls: authentication, tenant scoping, input validation, secret handling, audit and human approval. Production scale requires PostgreSQL, vector database, object storage, queue/scheduler, centralized telemetry and managed secrets.