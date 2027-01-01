# API Documentation - Deep Learning

## Endpoints

### GET /api/features/Deep_Learning
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Deep Learning",
    "category": "AI",
    "enabled": true
}
```

### POST /api/feature/Deep_Learning/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Deep_Learning.php
Execute PHP handler for this feature.

**Response:** HTML output
