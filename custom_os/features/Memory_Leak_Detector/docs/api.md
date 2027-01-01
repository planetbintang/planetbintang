# API Documentation - Memory Leak Detector

## Endpoints

### GET /api/features/Memory_Leak_Detector
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Memory Leak Detector",
    "category": "Memory",
    "enabled": true
}
```

### POST /api/feature/Memory_Leak_Detector/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Memory_Leak_Detector.php
Execute PHP handler for this feature.

**Response:** HTML output
