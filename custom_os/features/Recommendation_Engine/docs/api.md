# API Documentation - Recommendation Engine

## Endpoints

### GET /api/features/Recommendation_Engine
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Recommendation Engine",
    "category": "AI",
    "enabled": true
}
```

### POST /api/feature/Recommendation_Engine/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Recommendation_Engine.php
Execute PHP handler for this feature.

**Response:** HTML output
