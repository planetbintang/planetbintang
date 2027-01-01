# API Documentation - Kernel Module

## Endpoints

### GET /api/features/Kernel_Module
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Kernel Module",
    "category": "System",
    "enabled": true
}
```

### POST /api/feature/Kernel_Module/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Kernel_Module.php
Execute PHP handler for this feature.

**Response:** HTML output
