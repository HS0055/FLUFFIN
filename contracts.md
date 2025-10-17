# Fluffin Landing Page - API Contracts

## Current Implementation Status

### Frontend (✅ Complete with Mock Data)
- Multi-language support (English, Spanish, Russian)
- Language-specific video content placeholders
- Model application form with validation
- All UI sections implemented
- Mock data storage in browser

### Mock Data Location
- File: `/app/frontend/src/mock.js`
- Functions: `getMockApplications()`, `saveMockApplication()`
- Currently stores applications in memory (lost on refresh)

## Backend Implementation Plan

### 1. Database Schema

#### Collection: `applications`
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, validated),
  age: Number (required, min: 18),
  location: String (required),
  experience: String (required),
  socials: String (optional),
  message: String (required),
  language: String (en/es/ru) - track which language form was submitted in,
  status: String (enum: ['pending', 'approved', 'rejected'], default: 'pending'),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

### 2. API Endpoints to Implement

#### POST /api/applications
**Purpose**: Submit new model application
**Request Body**:
```json
{
  "name": "string",
  "email": "string",
  "age": number,
  "location": "string",
  "experience": "string",
  "socials": "string (optional)",
  "message": "string",
  "language": "string (optional, detected from frontend)"
}
```
**Response**:
```json
{
  "id": "string",
  "message": "Application submitted successfully",
  "status": "pending"
}
```

#### GET /api/applications (Optional - Admin)
**Purpose**: Retrieve all applications (for future admin panel)
**Query Params**: 
- status: filter by status
- limit: pagination
- skip: pagination

**Response**:
```json
{
  "applications": [],
  "total": number
}
```

#### GET /api/applications/:id (Optional)
**Purpose**: Get single application details

### 3. Frontend Integration Steps

#### Replace Mock Functions
In `/app/frontend/src/pages/Home.jsx`:

**Current (Mock)**:
```javascript
import { saveMockApplication } from '../mock';

const handleSubmit = (e) => {
  e.preventDefault();
  saveMockApplication(formData);
  toast({ title: "Success", description: "Application submitted" });
};
```

**New (Backend)**:
```javascript
import axios from 'axios';
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await axios.post(
      `${BACKEND_URL}/api/applications`, 
      { ...formData, language }
    );
    toast({ 
      title: t.form.successTitle, 
      description: t.form.successDesc 
    });
    setFormData({ /* reset form */ });
  } catch (error) {
    toast({ 
      title: "Error", 
      description: "Failed to submit application. Please try again." 
    });
  }
};
```

### 4. Backend File Structure

```
/app/backend/
├── server.py (main FastAPI app)
├── models/
│   └── application.py (Pydantic models)
├── routes/
│   └── applications.py (API endpoints)
└── .env (environment variables)
```

### 5. Validation Rules

- **Email**: Valid email format
- **Age**: Must be 18 or older
- **Required fields**: name, email, age, location, experience, message
- **Optional fields**: socials, language
- **Max lengths**: 
  - name: 100 chars
  - message: 1000 chars
  - location: 100 chars

### 6. Error Handling

Backend should return appropriate HTTP status codes:
- 201: Application created successfully
- 400: Validation error (missing/invalid fields)
- 500: Server error

Frontend should display user-friendly error messages based on language.

### 7. Testing Checklist

After backend implementation:
- [ ] Test form submission in all 3 languages
- [ ] Verify data is saved to MongoDB
- [ ] Test validation errors
- [ ] Test required/optional fields
- [ ] Test age validation (min 18)
- [ ] Test email format validation
- [ ] Verify toast notifications work
- [ ] Test form reset after submission

### 8. Future Enhancements (Not in MVP)

- Email notifications to admin on new application
- Automated response email to applicant
- Admin dashboard to manage applications
- Application status tracking
- File upload for portfolio/photos
