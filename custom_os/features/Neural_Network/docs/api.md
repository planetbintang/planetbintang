# API Documentation - Neural Network

## Endpoints

### GET /api/features/Neural_Network
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Neural Network",
    "category": "AI",
    "enabled": true
}
```

### POST /api/feature/Neural_Network/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Neural_Network.php
Execute PHP handler for this feature.

**Response:** HTML output
