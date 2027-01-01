# API Documentation - CI/CD Pipeline

## Endpoints

### GET /api/features/CI/CD_Pipeline
Returns the current status of the feature.

**Response:**
```json
{
    "name": "CI/CD Pipeline",
    "category": "DevOps",
    "enabled": true
}
```

### POST /api/feature/CI/CD_Pipeline/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/CI/CD_Pipeline.php
Execute PHP handler for this feature.

**Response:** HTML output
