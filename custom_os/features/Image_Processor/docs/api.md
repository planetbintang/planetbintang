# API Documentation - Image Processor

## Endpoints

### GET /api/features/Image_Processor
Returns the current status of the feature.

**Response:**
```json
{
    "name": "Image Processor",
    "category": "Multimedia",
    "enabled": true
}
```

### POST /api/feature/Image_Processor/toggle
Toggle the feature on/off.

**Response:**
```json
{
    "status": "success",
    "enabled": true
}
```

### GET /php/Image_Processor.php
Execute PHP handler for this feature.

**Response:** HTML output
