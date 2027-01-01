# API Documentation - RAM Optimizer

## Endpoints

### GET /api/features/RAM_Optimizer
Returns the current status of the feature.

**Response:**
```json
{
    "name": "RAM Optimizer",
    "category": "Memory",
    "enabled": true
}
```

### POST /api/feature/RAM_Optimizer/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/RAM_Optimizer.php
Execute PHP handler for this feature.

**Response:** HTML output
