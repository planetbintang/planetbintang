# API Documentation - VPN Client

## Endpoints

### GET /api/features/VPN_Client
Returns the current status of the feature.

**Response:**
```json
{
    "name": "VPN Client",
    "category": "Network",
    "enabled": true
}
```

### POST /api/feature/VPN_Client/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/VPN_Client.php
Execute PHP handler for this feature.

**Response:** HTML output
