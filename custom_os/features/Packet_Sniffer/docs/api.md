# API Documentation - Packet Sniffer

## Endpoints

### GET /api/features/Packet_Sniffer
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Packet Sniffer",
    "category": "Network",
    "enabled": true
}
```

### POST /api/feature/Packet_Sniffer/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Packet_Sniffer.php
Execute PHP handler for this feature.

**Response:** HTML output
