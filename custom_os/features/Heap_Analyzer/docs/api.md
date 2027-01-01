# API Documentation - Heap Analyzer

## Endpoints

### GET /api/features/Heap_Analyzer
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Heap Analyzer",
    "category": "Memory",
    "enabled": true
}
```

### POST /api/feature/Heap_Analyzer/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Heap_Analyzer.php
Execute PHP handler for this feature.

**Response:** HTML output
