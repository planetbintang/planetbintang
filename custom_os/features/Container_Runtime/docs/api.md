# API Documentation - Container Runtime

## Endpoints

### GET /api/features/Container_Runtime
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Container Runtime",
    "category": "DevOps",
    "enabled": true
}
```

### POST /api/feature/Container_Runtime/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Container_Runtime.php
Execute PHP handler for this feature.

**Response:** HTML output
