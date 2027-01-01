# API Documentation - Auto Backup

## Endpoints

### GET /api/features/Auto_Backup
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Auto Backup",
    "category": "Filesystem",
    "enabled": true
}
```

### POST /api/feature/Auto_Backup/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Auto_Backup.php
Execute PHP handler for this feature.

**Response:** HTML output
