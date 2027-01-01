# API Documentation - ML Engine

## Endpoints

### GET /api/features/ML_Engine
Returns the current status of the feature.

**Response:**
```json
{
    "name": "ML Engine",
    "category": "AI",
    "enabled": true
}
```

### POST /api/feature/ML_Engine/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/ML_Engine.php
Execute PHP handler for this feature.

**Response:** HTML output
