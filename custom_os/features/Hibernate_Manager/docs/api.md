# API Documentation - Hibernate Manager

## Endpoints

### GET /api/features/Hibernate_Manager
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Hibernate Manager",
    "category": "Power",
    "enabled": true
}
```

### POST /api/feature/Hibernate_Manager/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Hibernate_Manager.php
Execute PHP handler for this feature.

**Response:** HTML output
