# API Documentation - Load Balancer

## Endpoints

### GET /api/features/Load_Balancer
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Load Balancer",
    "category": "Network",
    "enabled": true
}
```

### POST /api/feature/Load_Balancer/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Load_Balancer.php
Execute PHP handler for this feature.

**Response:** HTML output
