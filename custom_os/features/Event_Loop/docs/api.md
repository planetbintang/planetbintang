# API Documentation - Event Loop

## Endpoints

### GET /api/features/Event_Loop
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Event Loop",
    "category": "System",
    "enabled": true
}
```

### POST /api/feature/Event_Loop/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Event_Loop.php
Execute PHP handler for this feature.

**Response:** HTML output
