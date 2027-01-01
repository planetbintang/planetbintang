# API Documentation - Storage Analyzer

## Endpoints

### GET /api/features/Storage_Analyzer
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Storage Analyzer",
    "category": "Filesystem",
    "enabled": true
}
```

### POST /api/feature/Storage_Analyzer/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Storage_Analyzer.php
Execute PHP handler for this feature.

**Response:** HTML output
