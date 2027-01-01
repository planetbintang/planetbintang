# API Documentation - Thread Pool

## Endpoints

### GET /api/features/Thread_Pool
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Thread Pool",
    "category": "System",
    "enabled": true
}
```

### POST /api/feature/Thread_Pool/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Thread_Pool.php
Execute PHP handler for this feature.

**Response:** HTML output
