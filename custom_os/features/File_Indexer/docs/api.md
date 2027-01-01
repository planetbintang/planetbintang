# API Documentation - File Indexer

## Endpoints

### GET /api/features/File_Indexer
Returns the current status of the feature.

**Response:**
```json
{
    "name": "File Indexer",
    "category": "Filesystem",
    "enabled": true
}
```

### POST /api/feature/File_Indexer/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/File_Indexer.php
Execute PHP handler for this feature.

**Response:** HTML output
