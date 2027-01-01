# API Documentation - Security Audit

## Endpoints

### GET /api/features/Security_Audit
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Security Audit",
    "category": "Security",
    "enabled": true
}
```

### POST /api/feature/Security_Audit/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Security_Audit.php
Execute PHP handler for this feature.

**Response:** HTML output
