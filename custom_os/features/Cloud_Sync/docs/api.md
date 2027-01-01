# API Documentation - Cloud Sync

## Endpoints

### GET /api/features/Cloud_Sync
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Cloud Sync",
    "category": "Filesystem",
    "enabled": true
}
```

### POST /api/feature/Cloud_Sync/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Cloud_Sync.php
Execute PHP handler for this feature.

**Response:** HTML output
