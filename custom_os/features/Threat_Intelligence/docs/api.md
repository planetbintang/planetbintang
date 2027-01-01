# API Documentation - Threat Intelligence

## Endpoints

### GET /api/features/Threat_Intelligence
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Threat Intelligence",
    "category": "Security",
    "enabled": true
}
```

### POST /api/feature/Threat_Intelligence/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Threat_Intelligence.php
Execute PHP handler for this feature.

**Response:** HTML output
