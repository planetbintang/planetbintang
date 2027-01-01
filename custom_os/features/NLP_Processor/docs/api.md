# API Documentation - NLP Processor

## Endpoints

### GET /api/features/NLP_Processor
Returns the current status of the feature.

**Response:**
```json
{
    "name": "NLP Processor",
    "category": "AI",
    "enabled": true
}
```

### POST /api/feature/NLP_Processor/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/NLP_Processor.php
Execute PHP handler for this feature.

**Response:** HTML output
