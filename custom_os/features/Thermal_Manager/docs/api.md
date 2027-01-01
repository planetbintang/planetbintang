# API Documentation - Thermal Manager

## Endpoints

### GET /api/features/Thermal_Manager
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Thermal Manager",
    "category": "Power",
    "enabled": true
}
```

### POST /api/feature/Thermal_Manager/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Thermal_Manager.php
Execute PHP handler for this feature.

**Response:** HTML output
