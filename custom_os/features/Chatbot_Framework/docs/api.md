# API Documentation - Chatbot Framework

## Endpoints

### GET /api/features/Chatbot_Framework
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Chatbot Framework",
    "category": "AI",
    "enabled": true
}
```

### POST /api/feature/Chatbot_Framework/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Chatbot_Framework.php
Execute PHP handler for this feature.

**Response:** HTML output
