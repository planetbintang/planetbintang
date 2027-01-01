# API Documentation - Memory Profiler

## Endpoints

### GET /api/features/Memory_Profiler
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Memory Profiler",
    "category": "Memory",
    "enabled": true
}
```

### POST /api/feature/Memory_Profiler/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Memory_Profiler.php
Execute PHP handler for this feature.

**Response:** HTML output
