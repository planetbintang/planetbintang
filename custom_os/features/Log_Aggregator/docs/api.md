# API Documentation - Log Aggregator

## Endpoints

### GET /api/features/Log_Aggregator
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Log Aggregator",
    "category": "DevOps",
    "enabled": true
}
```

### POST /api/feature/Log_Aggregator/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Log_Aggregator.php
Execute PHP handler for this feature.

**Response:** HTML output
