# API Documentation - Deployment Tool

## Endpoints

### GET /api/features/Deployment_Tool
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Deployment Tool",
    "category": "DevOps",
    "enabled": true
}
```

### POST /api/feature/Deployment_Tool/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Deployment_Tool.php
Execute PHP handler for this feature.

**Response:** HTML output
