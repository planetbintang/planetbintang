# API Documentation - Battery Saver

## Endpoints

### GET /api/features/Battery_Saver
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Battery Saver",
    "category": "Power",
    "enabled": true
}
```

### POST /api/feature/Battery_Saver/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Battery_Saver.php
Execute PHP handler for this feature.

**Response:** HTML output
