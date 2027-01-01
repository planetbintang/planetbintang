# API Documentation - Speech Recognition

## Endpoints

### GET /api/features/Speech_Recognition
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Speech Recognition",
    "category": "AI",
    "enabled": true
}
```

### POST /api/feature/Speech_Recognition/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Speech_Recognition.php
Execute PHP handler for this feature.

**Response:** HTML output
