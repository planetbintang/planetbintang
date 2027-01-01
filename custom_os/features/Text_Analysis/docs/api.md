# API Documentation - Text Analysis

## Endpoints

### GET /api/features/Text_Analysis
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Text Analysis",
    "category": "AI",
    "enabled": true
}
```

### POST /api/feature/Text_Analysis/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Text_Analysis.php
Execute PHP handler for this feature.

**Response:** HTML output
