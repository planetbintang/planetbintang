# API Documentation - DNS Resolver

## Endpoints

### GET /api/features/DNS_Resolver
Returns the current status of the feature.

**Response:**
```json
{
    "name": "DNS Resolver",
    "category": "Network",
    "enabled": true
}
```

### POST /api/feature/DNS_Resolver/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/DNS_Resolver.php
Execute PHP handler for this feature.

**Response:** HTML output
