# API Documentation - File Recovery

## Endpoints

### GET /api/features/File_Recovery
Returns the current status of the feature.

**Response:**
```json
{
    "name": "File Recovery",
    "category": "Filesystem",
    "enabled": true
}
```

### POST /api/feature/File_Recovery/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/File_Recovery.php
Execute PHP handler for this feature.

**Response:** HTML output
