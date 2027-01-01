# API Documentation - Accessibility Tools

## Endpoints

### GET /api/features/Accessibility_Tools
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Accessibility Tools",
    "category": "UX",
    "enabled": true
}
```

### POST /api/feature/Accessibility_Tools/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Accessibility_Tools.php
Execute PHP handler for this feature.

**Response:** HTML output
