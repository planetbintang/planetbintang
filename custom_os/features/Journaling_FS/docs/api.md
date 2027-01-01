# API Documentation - Journaling FS

## Endpoints

### GET /api/features/Journaling_FS
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Journaling FS",
    "category": "Filesystem",
    "enabled": true
}
```

### POST /api/feature/Journaling_FS/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Journaling_FS.php
Execute PHP handler for this feature.

**Response:** HTML output
