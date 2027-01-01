# API Documentation - DHCP Server

## Endpoints

### GET /api/features/DHCP_Server
Returns the current status of the feature.

**Response:**
```json
{
    "name": "DHCP Server",
    "category": "Network",
    "enabled": true
}
```

### POST /api/feature/DHCP_Server/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/DHCP_Server.php
Execute PHP handler for this feature.

**Response:** HTML output
