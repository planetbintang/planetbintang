# API Documentation - Search Engine

## Endpoints

### GET /api/features/Search_Engine
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Search Engine",
    "category": "UX",
    "enabled": true
}
```

### POST /api/feature/Search_Engine/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Search_Engine.php
Execute PHP handler for this feature.

**Response:** HTML output
