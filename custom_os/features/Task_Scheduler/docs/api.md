# API Documentation - Task Scheduler

## Endpoints

### GET /api/features/Task_Scheduler
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Task Scheduler",
    "category": "System",
    "enabled": true
}
```

### POST /api/feature/Task_Scheduler/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Task_Scheduler.php
Execute PHP handler for this feature.

**Response:** HTML output
