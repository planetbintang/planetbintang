# API Documentation - Virtual Memory

## Endpoints

### GET /api/features/Virtual_Memory
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Virtual Memory",
    "category": "Memory",
    "enabled": true
}
```

### POST /api/feature/Virtual_Memory/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Virtual_Memory.php
Execute PHP handler for this feature.

**Response:** HTML output
