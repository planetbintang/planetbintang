# API Documentation - Snapshot Manager

## Endpoints

### GET /api/features/Snapshot_Manager
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Snapshot Manager",
    "category": "Filesystem",
    "enabled": true
}
```

### POST /api/feature/Snapshot_Manager/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Snapshot_Manager.php
Execute PHP handler for this feature.

**Response:** HTML output
