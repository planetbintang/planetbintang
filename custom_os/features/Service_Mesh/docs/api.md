# API Documentation - Service Mesh

## Endpoints

### GET /api/features/Service_Mesh
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Service Mesh",
    "category": "DevOps",
    "enabled": true
}
```

### POST /api/feature/Service_Mesh/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Service_Mesh.php
Execute PHP handler for this feature.

**Response:** HTML output
