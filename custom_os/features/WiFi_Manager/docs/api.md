# API Documentation - WiFi Manager

## Endpoints

### GET /api/features/WiFi_Manager
Returns the current status of the feature.

**Response:**
```json
{
    "name": "WiFi Manager",
    "category": "Network",
    "enabled": true
}
```

### POST /api/feature/WiFi_Manager/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/WiFi_Manager.php
Execute PHP handler for this feature.

**Response:** HTML output
