# API Documentation - Image Recognizer

## Endpoints

### GET /api/features/Image_Recognizer
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Image Recognizer",
    "category": "AI",
    "enabled": true
}
```

### POST /api/feature/Image_Recognizer/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Image_Recognizer.php
Execute PHP handler for this feature.

**Response:** HTML output
