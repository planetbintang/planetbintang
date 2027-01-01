# Orchestrator

Sequence: intake -> policy -> dependency resolution -> plan -> patch proposal -> tests -> security -> human approval -> deployment. Every run gets a trace ID. Retries are bounded and idempotent. Queued tasks are not completed tasks.
