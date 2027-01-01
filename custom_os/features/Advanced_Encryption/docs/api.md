# API Documentation - Advanced Encryption

## Endpoints

### GET /api/features/Advanced_Encryption
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Advanced Encryption",
    "category": "Security",
    "enabled": true
}
```

### POST /api/feature/Advanced_Encryption/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Advanced_Encryption.php
Execute PHP handler for this feature.

**Response:** HTML output
