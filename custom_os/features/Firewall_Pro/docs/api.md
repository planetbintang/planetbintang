# API Documentation - Firewall Pro

## Endpoints

### GET /api/features/Firewall_Pro
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Firewall Pro",
    "category": "Security",
    "enabled": true
}
```

### POST /api/feature/Firewall_Pro/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Firewall_Pro.php
Execute PHP handler for this feature.

**Response:** HTML output
