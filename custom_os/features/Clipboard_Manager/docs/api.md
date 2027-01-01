# API Documentation - Clipboard Manager

## Endpoints

### GET /api/features/Clipboard_Manager
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Clipboard Manager",
    "category": "UX",
    "enabled": true
}
```

### POST /api/feature/Clipboard_Manager/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Clipboard_Manager.php
Execute PHP handler for this feature.

**Response:** HTML output
