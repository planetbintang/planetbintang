# API Documentation - Disk Cleaner

## Endpoints

### GET /api/features/Disk_Cleaner
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Disk Cleaner",
    "category": "Filesystem",
    "enabled": true
}
```

### POST /api/feature/Disk_Cleaner/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Disk_Cleaner.php
Execute PHP handler for this feature.

**Response:** HTML output
