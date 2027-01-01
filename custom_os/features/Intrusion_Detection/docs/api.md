# API Documentation - Intrusion Detection

## Endpoints

### GET /api/features/Intrusion_Detection
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Intrusion Detection",
    "category": "Security",
    "enabled": true
}
```

### POST /api/feature/Intrusion_Detection/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Intrusion_Detection.php
Execute PHP handler for this feature.

**Response:** HTML output
