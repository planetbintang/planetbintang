# Logical data schema
| Entity | Key fields | Purpose |
|---|---|---|
| ai_users | id, email, password_hash, tenant_id, role | Identity |
| ai_tenants | id, name, policy | Tenant boundary |
| ai_models | id, tenant_id, name, provider, status | Model registry |
| ai_agents | id, tenant_id, name, instructions, tools, status | Agent registry |
| ai_tools | id, tenant_id, name, schema, allowlisted | Tool permission registry |
| ai_workflows | id, tenant_id, definition, status | Workflow definitions |
| ai_sessions | id, tenant_id, user_id, role, content | Chat history |
| ai_documents | id, tenant_id, title, content | Knowledge source |
| ai_embeddings | id, document_id, vector_ref, model | Vector extension |
| ai_api_keys | id, tenant_id, secret_ref, scopes | Secret references only |
| ai_permissions | id, tenant_id, subject, resource, action | RBAC |
| ai_audit_logs | id, tenant_id, actor, action, at | Audit |
| ai_evaluations | id, tenant_id, dataset, score, created_at | Quality evaluation |

The starter JSON adapter currently implements users, models, agents, workflows, documents, sessions and audit. Other entities are explicit migration targets, not falsely represented as active database tables.