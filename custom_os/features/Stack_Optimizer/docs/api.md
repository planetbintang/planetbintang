# API Documentation - Stack Optimizer

## Endpoints

### GET /api/features/Stack_Optimizer
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Stack Optimizer",
    "category": "Memory",
    "enabled": true
}
```

### POST /api/feature/Stack_Optimizer/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Stack_Optimizer.php
Execute PHP handler for this feature.

**Response:** HTML output
