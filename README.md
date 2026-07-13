# SkillNetAI - Skill Matching and Intelligent Collaboration System

SkillNetAI is a web application that helps students find suitable teammates for projects based on their skills, interests, learning goals, and availability. It uses a recommendation algorithm to intelligently match users for collaborative learning and project development.

## Features

- User Registration & Login (JWT Authentication)
- User Profile Management
- Create and Manage Projects
- Intelligent Skill Matching
- Personalized Match Recommendations
- Real-time Project Chat (WebSocket)
- File Upload Support
- Responsive User Interface

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS

### Backend
- FastAPI
- SQLAlchemy
- SQLite
- JWT Authentication
- WebSockets

## Project Structure

```
SkillNetAI/
│
├── backend/
│   ├── main.py
│   ├── models.py
│   ├── database.py
│   ├── requirements.txt
│
└── frontend/
    ├── src/
    ├── package.json
    └── vite.config.js
```

## Recommendation Algorithm

The recommendation system calculates compatibility using:

- Skill Similarity
- Interest Similarity
- Learning Goal Similarity
- User Ratings

A weighted scoring function is used to rank the best collaborators.

## Installation

### Clone Repository

```bash
git clone https://github.com/Adhithishetty/SkillNetAI.git
cd SkillNetAI
```

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate      # Windows

pip install -r requirements.txt

uvicorn main:app --reload
```

Backend runs at:

```
http://127.0.0.1:8000
```

### Frontend

Open another terminal.

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

## Screenshots

### Login Page

![Login](screenshots/login.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Project Creation

![Project Creation](screenshots/NewProject.png)

### Skill Match Recommendations

![Recommendations](screenshots/recommendations.png)

### Real-Time Chat

![Chat](screenshots/chat.png)

### Project-Details

![Project Details](screenshots/projectDetails.png)

### User Profile

![Profile](screenshots/profile.png)

### Blog

![Blog](screenshots/Blog.png)



## Future Improvements

- Email Notifications
- AI-based Team Suggestions
- Video Meeting Integration
- Project Progress Tracking
- Admin Dashboard

## Author

**Adhithi Shetty**

GitHub:
https://github.com/Adhithishetty
