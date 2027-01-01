# API Documentation - Data Loss Prevention

## Endpoints

### GET /api/features/Data_Loss_Prevention
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Data Loss Prevention",
    "category": "Security",
    "enabled": true
}
```

### POST /api/feature/Data_Loss_Prevention/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Data_Loss_Prevention.php
Execute PHP handler for this feature.

**Response:** HTML output
