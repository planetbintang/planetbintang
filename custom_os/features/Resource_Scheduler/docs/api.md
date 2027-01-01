# API Documentation - Resource Scheduler

## Endpoints

### GET /api/features/Resource_Scheduler
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Resource Scheduler",
    "category": "DevOps",
    "enabled": true
}
```

### POST /api/feature/Resource_Scheduler/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Resource_Scheduler.php
Execute PHP handler for this feature.

**Response:** HTML output
