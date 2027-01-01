# API Documentation - Bluetooth Stack

## Endpoints

### GET /api/features/Bluetooth_Stack
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Bluetooth Stack",
    "category": "Network",
    "enabled": true
}
```

### POST /api/feature/Bluetooth_Stack/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Bluetooth_Stack.php
Execute PHP handler for this feature.

**Response:** HTML output
