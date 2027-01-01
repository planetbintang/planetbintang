# API Documentation - Antivirus Engine

## Endpoints

### GET /api/features/Antivirus_Engine
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Antivirus Engine",
    "category": "Security",
    "enabled": true
}
```

### POST /api/feature/Antivirus_Engine/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Antivirus_Engine.php
Execute PHP handler for this feature.

**Response:** HTML output
