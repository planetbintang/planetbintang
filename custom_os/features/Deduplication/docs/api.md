# API Documentation - Deduplication

## Endpoints

### GET /api/features/Deduplication
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Deduplication",
    "category": "Filesystem",
    "enabled": true
}
```

### POST /api/feature/Deduplication/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Deduplication.php
Execute PHP handler for this feature.

**Response:** HTML output
