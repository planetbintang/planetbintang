# API Documentation - Network Mapper

## Endpoints

### GET /api/features/Network_Mapper
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Network Mapper",
    "category": "Network",
    "enabled": true
}
```

### POST /api/feature/Network_Mapper/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Network_Mapper.php
Execute PHP handler for this feature.

**Response:** HTML output
