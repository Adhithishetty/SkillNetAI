from fastapi import UploadFile, File
from fastapi.staticfiles import StaticFiles
import shutil
import os
from fastapi import FastAPI, Depends, HTTPException, status
from pydantic import BaseModel, Field
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import or_
from database import engine, SessionLocal
import models
from fastapi import File, UploadFile
from fastapi.staticfiles import StaticFiles
from fastapi import UploadFile, File
from fastapi.staticfiles import StaticFiles
import shutil
from better_profanity import profanity
# from pydantic import BaseModel
from fastapi_mail import FastMail, MessageSchema, ConnectionConfig
from pydantic import EmailStr
import random
from fastapi import WebSocket, WebSocketDisconnect
from typing import Dict, List
import json

from passlib.context import CryptContext
from typing import Dict, List
from jose import jwt, JWTError
from datetime import datetime, timedelta
from fastapi.security import OAuth2PasswordBearer
import os

app = FastAPI()

if not os.path.exists("uploads"):
    os.makedirs("uploads")

app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")



conf = ConnectionConfig(
    MAIL_USERNAME="skillnet398@gmail.com",
    MAIL_PASSWORD="irgvxhlppzchdwff",
    MAIL_FROM="skillnet398@gmail.com",
    MAIL_PORT=587,
    MAIL_SERVER="smtp.gmail.com",
    MAIL_STARTTLS=True,
    MAIL_SSL_TLS=False,
    USE_CREDENTIALS=True
)


class EmailRequest(BaseModel):
    email: EmailStr

class OTPVerify(BaseModel):
    email: EmailStr
    otp: str

otp_store = {}

@app.post("/send-otp")
async def send_otp(data: EmailRequest):

    otp = str(random.randint(100000, 999999))

    otp_store[data.email] = otp

    message = MessageSchema(
        subject="SkillNetAI Email Verification",
        recipients=[data.email],
        body=f"Your SkillNetAI verification code is: {otp}",
        subtype="plain"
    )

    fm = FastMail(conf)
    await fm.send_message(message)

    return {"message": "OTP sent successfully"} 

@app.post("/verify-otp")
def verify_otp(data: OTPVerify):

    stored_otp = otp_store.get(data.email)

    if not stored_otp:
        raise HTTPException(
            status_code=400,
            detail="OTP expired or not found"
        )

    if stored_otp != data.otp:
        raise HTTPException(
            status_code=400,
            detail="Invalid OTP"
        )

    del otp_store[data.email]

    return {
        "message": "Email verified successfully"
    }

# ==========================
# CORS
# ==========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==========================
# DB Init
# ==========================
models.Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ==========================
# Auth Config
# ==========================
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
SECRET_KEY = os.getenv("SECRET_KEY", "devsecretkey")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 15
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")

# ==========================
# Schemas   
# ==========================
class UserSignup(BaseModel):
    username: str
    email: str
    password: str = Field(..., min_length=6)
    college: str
    skills: str
    experience: int

class LoginRequest(BaseModel):
    email: str
    password: str

from pydantic import BaseModel, Field

class ProjectCreate(BaseModel):
    title: str
    description: str = Field(..., min_length=150)
    required_skills: str


# ==========================
# Auth Helpers
# ==========================
def get_current_user(token: str = Depends(oauth2_scheme),
                     db: Session = Depends(get_db)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")

        user = db.query(models.User).filter(
            models.User.email == email
        ).first()

        if not user:
            raise HTTPException(status_code=401, detail="User not found")

        return user

    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")


# ==========================
# Signup
# ==========================
@app.post("/signup")
def signup(user: UserSignup, db: Session = Depends(get_db)):
    existing = db.query(models.User).filter(
        models.User.email == user.email
    ).first()

    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed = pwd_context.hash(user.password)

    new_user = models.User(
        username=user.username,
        email=user.email,
        password=hashed,
        college=user.college,
        skills=user.skills,
        experience=user.experience,
        rating=0.0
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"message": "User created successfully"}


# ==========================
# Login
# ==========================
@app.post("/login")
def login(request: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(
        models.User.email == request.email
    ).first()

    if not user or not pwd_context.verify(request.password, user.password):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)

    token = jwt.encode(
        {"sub": user.email, "exp": expire},
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return {
    "access_token": token,
    "token_type": "bearer",
    "user": {
        "id": user.id,
        "username": user.username,
        "email": user.email
    }
}

# ==========================
# UPLOAD PROFILE IMAGE
# ==========================

@app.put("/me/profile-image")
def upload_profile_image(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    file_location = f"uploads/{current_user.id}_{file.filename}"

    with open(file_location, "wb") as buffer:
        buffer.write(file.file.read())

    current_user.profile_image = file_location
    db.commit()

    return {
        "message": "Profile image uploaded",
        "image_url": f"http://127.0.0.1:8000/{file_location}"
    }
# ==========================
# Create Project
# ==========================
@app.post("/projects")
def create_project(project: ProjectCreate,
                   db: Session = Depends(get_db),
                   current_user: models.User = Depends(get_current_user)):
    word_count = len(project.description.strip().split())

    if word_count < 30:
        raise HTTPException(
            status_code=400,
            detail="Project description must contain at least 20 words."
        )

    new_project = models.Project(
        title=project.title,
        description=project.description,
        required_skills=project.required_skills,
        status="ongoing",
        stars="⭐",
        rating=0.0,
        owner_id=current_user.id
    )

    db.add(new_project)
    db.commit()
    db.refresh(new_project)

    return new_project


# ==========================
# Get My Projects
# ==========================
@app.get("/projects")
def get_projects(current_user: models.User = Depends(get_current_user),
                 db: Session = Depends(get_db)):

    owned_projects = db.query(models.Project).filter(
        models.Project.owner_id == current_user.id
    ).all()

    collaborated_projects = db.query(models.Project).join(
        models.ProjectCollaborator
    ).filter(
        models.ProjectCollaborator.user_id == current_user.id
    ).all()

    result = []

    # Owner projects
    for p in owned_projects:
        result.append({
            "id": p.id,
            "title": p.title,
            "description": p.description,
            "required_skills": p.required_skills,
            "status": p.status,
            "rating": p.rating,
            "role": "owner"
        })

    # Collaborator projects
    for p in collaborated_projects:
        result.append({
            "id": p.id,
            "title": p.title,
            "description": p.description,
            "required_skills": p.required_skills,
            "status": p.status,
            "rating": p.rating,
            "role": "collaborator"
        })

    return result
    return result


# ==========================
# GET PREVIOUS PROJECTS
# ==========================
@app.get("/projects/previous")
def get_previous_projects(
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    owned_projects = db.query(models.Project).filter(
        models.Project.owner_id == current_user.id,
        models.Project.status == "completed"
    ).all()

    collaborated_projects = db.query(models.Project).join(
        models.ProjectCollaborator
    ).filter(
        models.ProjectCollaborator.user_id == current_user.id,
        models.Project.status == "completed"
    ).all()

    result = []

    for p in owned_projects:
        result.append({
            "id": p.id,
            "title": p.title,
            "description": p.description,
            "required_skills": p.required_skills,
            "status": p.status,
            "rating": p.rating,
            "role": "owner"
        })

    for p in collaborated_projects:
        result.append({
            "id": p.id,
            "title": p.title,
            "description": p.description,
            "required_skills": p.required_skills,
            "status": p.status,
            "rating": p.rating,
            "role": "collaborator"
        })

    return result

# ==========================
# Get My Profile
# ==========================
@app.get("/me")
def get_my_profile(current_user: models.User = Depends(get_current_user),
                   db: Session = Depends(get_db)):

    projects = db.query(models.Project).filter(
        models.Project.owner_id == current_user.id
    ).all()

    return {
        "id": current_user.id,
        "username": current_user.username,
        "email": current_user.email,
        "college": current_user.college,
        "skills": current_user.skills,
        "experience": current_user.experience,
        "rating": current_user.rating,
        "total_projects": len(projects),
        "completed_projects": len([p for p in projects if p.status == "completed"])
    }


# ==========================
# MATCH USERS
# ==========================
@app.get("/match/project/{project_id}")
def match_users(project_id: int,
                db: Session = Depends(get_db),
                current_user: models.User = Depends(get_current_user)):

    project = db.query(models.Project).filter(
        models.Project.id == project_id
    ).first()

    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    project_skills = [
        s.strip().lower()
        for s in project.required_skills.split(",")
        if s.strip()
    ]

    matches = []

    users = db.query(models.User).all()

    for user in users:
        if user.id == project.owner_id or not user.skills:
            continue

        user_skills = [
            s.strip().lower()
            for s in user.skills.split(",")
            if s.strip()
        ]

        matched = set(project_skills) & set(user_skills)

        if not matched:
            continue

        skill_score = ((len(matched) / len(project_skills)) * 70) if project_skills else 0
        experience_score = min(user.experience, 5) * 5
        rating_score = (user.rating or 0) * 5

        score = skill_score + experience_score + rating_score

        matches.append({
            "user_id": user.id,
            "username": user.username,
            "match_score": round(min(score, 100), 2),
            "matched_skills": list(matched),
            "experience": user.experience,
            "rating": user.rating
        })

    matches.sort(key=lambda x: x["match_score"], reverse=True)

    return {
        "project_id": project.id,
        "project_title": project.title,
        "matches": matches
    }


# ==========================
# SEND INVITE
# ==========================
@app.post("/projects/{project_id}/invite/{user_id}")
def send_invite(project_id: int,
                user_id: int,
                db: Session = Depends(get_db),
                current_user: models.User = Depends(get_current_user)):

    project = db.query(models.Project).filter(
        models.Project.id == project_id
    ).first()

    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    if project.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Only owner can invite")

    if project.owner_id == user_id:
        raise HTTPException(status_code=400, detail="Cannot invite yourself")

    existing = db.query(models.ProjectInvite).filter(
        models.ProjectInvite.project_id == project_id,
        models.ProjectInvite.invited_user_id == user_id
    ).first()

    if existing:
        raise HTTPException(status_code=400, detail="User already invited")

    # Create invite
    invite = models.ProjectInvite(
        project_id=project_id,
        invited_user_id=user_id
    )

    db.add(invite)

    # 🔔 Create notification for invited user
    notification = models.Notification(
        user_id=user_id,
        type="invite",
        message=f"You were invited to join project '{project.title}'"
    )

    db.add(notification)

    db.commit()

    return {"message": "Invite sent"}
# ==========================
# GET MY INVITES
# ==========================
@app.get("/invites/me")
def get_my_invites(db: Session = Depends(get_db),
                   current_user: models.User = Depends(get_current_user)):

    invites = db.query(models.ProjectInvite).filter(
        models.ProjectInvite.invited_user_id == current_user.id
    ).all()

    result = []

    for invite in invites:
        project = db.query(models.Project).filter(
            models.Project.id == invite.project_id
        ).first()

        result.append({
            "invite_id": invite.id,
            "project_id": invite.project_id,
            "project_title": project.title if project else "Unknown",
            "status": invite.status,
            "created_at": invite.created_at
        })

    return result

# ==========================
# GET SENT INVITES (Owner View)
# ==========================
@app.get("/invites/sent")
def get_sent_invites(db: Session = Depends(get_db),
                     current_user: models.User = Depends(get_current_user)):

    invites = db.query(models.ProjectInvite).join(
        models.Project
    ).filter(
        models.Project.owner_id == current_user.id
    ).all()

    result = []

    for invite in invites:
        user = db.query(models.User).filter(
            models.User.id == invite.invited_user_id
        ).first()

        project = db.query(models.Project).filter(
            models.Project.id == invite.project_id
        ).first()

        result.append({
            "invite_id": invite.id,
            "project_id": invite.project_id,
            "project_title": project.title if project else "Unknown",
            "invited_user": user.username if user else "Unknown",
            "status": invite.status
        })

    return result



# ==========================
# ACCEPT INVITE
# ==========================
@app.post("/invites/{invite_id}/accept")
def accept_invite(invite_id: int,
                  db: Session = Depends(get_db),
                  current_user: models.User = Depends(get_current_user)):

    invite = db.query(models.ProjectInvite).filter(
        models.ProjectInvite.id == invite_id
    ).first()

    if not invite:
        raise HTTPException(status_code=404, detail="Invite not found")

    if invite.invited_user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    if invite.status != "pending":
        raise HTTPException(status_code=400, detail="Already processed")

    invite.status = "accepted"

    existing_collab = db.query(models.ProjectCollaborator).filter(
        models.ProjectCollaborator.project_id == invite.project_id,
        models.ProjectCollaborator.user_id == current_user.id
    ).first()

    if not existing_collab:
        new_collab = models.ProjectCollaborator(
            project_id=invite.project_id,
            user_id=current_user.id
        )
        db.add(new_collab)

    # 🔔 ADD NOTIFICATION HERE
    project = db.query(models.Project).filter(
        models.Project.id == invite.project_id
    ).first()

    if project:
        db.add(models.Notification(
            user_id=project.owner_id,
            type="invite_accepted",
            message=f"{current_user.username} accepted your invite for '{project.title}'"
        ))

    # ✅ ONE commit at end
    db.commit()
# ==========================
# RATE PROJECT
# ==========================
@app.post("/projects/{project_id}/rate/{rating_value}")
def rate_project(project_id: int,
                 rating_value: int,
                 db: Session = Depends(get_db),
                 current_user: models.User = Depends(get_current_user)):

    if rating_value < 1 or rating_value > 5:
        raise HTTPException(status_code=400, detail="Rating must be 1 to 5")

    project = db.query(models.Project).filter(
        models.Project.id == project_id
    ).first()

    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

   # if project.status != "completed":
       # raise HTTPException(status_code=400, detail="Project not completed yet")

    # ✅ Allow BOTH owner and collaborator to rate
    is_owner = project.owner_id == current_user.id

    is_collab = db.query(models.ProjectCollaborator).filter(
        models.ProjectCollaborator.project_id == project_id,
        models.ProjectCollaborator.user_id == current_user.id
    ).first()

    if not (is_owner or is_collab):
        raise HTTPException(status_code=403, detail="Not allowed to rate")
    # Prevent double rating
    existing = db.query(models.ProjectRating).filter(
        models.ProjectRating.project_id == project_id,
        models.ProjectRating.user_id == current_user.id
    ).first()

# ⚠️ TEMP FIX: allow multiple ratings
# (we’ll improve later)
   # if existing:
    #    raise HTTPException(status_code=400, detail="Already rated")

    # Determine receiver (who is being rated)

    # Decide who is being rated

    if project.owner_id == current_user.id:
    # owner rating collaborator
        collab = db.query(models.ProjectCollaborator).filter(
            models.ProjectCollaborator.project_id == project_id
        ).first()

        if not collab:
            raise HTTPException(status_code=400, detail="No collaborator found")

        receiver_id = collab.user_id

    else:
    # collaborator rating owner
        receiver_id = project.owner_id

        new_rating = models.ProjectRating(
            project_id=project_id,
            user_id=receiver_id,   # ✅ FIX
            rating=rating_value
        )

    db.add(new_rating)
    db.commit()

    # Recalculate project average rating
    ratings = db.query(models.ProjectRating).filter(
        models.ProjectRating.project_id == project_id
    ).all()

    total = sum(r.rating for r in ratings)
    count = len(ratings)

    project.rating = round(total / count, 2)

    # 🔔 Create notification for project owner
    notification = models.Notification(
        user_id=project.owner_id,
        type="rating",
        message=f"Your project '{project.title}' received a {rating_value}⭐ rating"
    )

    db.add(notification)

    # 🔥 Update project owner's overall rating
    owner = db.query(models.User).filter(
        models.User.id == project.owner_id
    ).first()

    if owner:
        completed_projects = db.query(models.Project).filter(
            models.Project.owner_id == owner.id,
            models.Project.status == "completed"
        ).all()

        if completed_projects:
            avg = sum(p.rating for p in completed_projects) / len(completed_projects)
            owner.rating = round(avg, 2)

    db.commit()

    return {"message": "Rating submitted"}
# ==========================
# RATE COLLABORATOR (NEW)
# ==========================
@app.post("/projects/{project_id}/rate-user/{user_id}/{rating_value}")
def rate_user(
    project_id: int,
    user_id: int,
    rating_value: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):

    # ✅ Validate rating
    if rating_value < 1 or rating_value > 5:
        raise HTTPException(status_code=400, detail="Rating must be 1 to 5")

    # ✅ Get project
    project = db.query(models.Project).filter(
        models.Project.id == project_id
    ).first()

    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    # ✅ Only OWNER can rate collaborators
    if project.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Only owner can rate collaborators")

    # ✅ Check collaborator exists
    collab = db.query(models.ProjectCollaborator).filter(
        models.ProjectCollaborator.project_id == project_id,
        models.ProjectCollaborator.user_id == user_id
    ).first()

    if not collab:
        raise HTTPException(status_code=400, detail="User is not a collaborator")

    # ❌ Prevent self rating
    if user_id == current_user.id:
        raise HTTPException(status_code=400, detail="Cannot rate yourself")

    # ❌ Prevent duplicate rating
    existing = db.query(models.ProjectRating).filter(
        models.ProjectRating.project_id == project_id,
        models.ProjectRating.user_id == user_id
    ).first()

    if existing:
        raise HTTPException(status_code=400, detail="Already rated this user")

    # ✅ Save rating
    new_rating = models.ProjectRating(
        project_id=project_id,
        user_id=user_id,
        rating=rating_value
    )

    db.add(new_rating)
    db.commit()

    # ✅ Update collaborator average rating
    ratings = db.query(models.ProjectRating).filter(
        models.ProjectRating.user_id == user_id
    ).all()

    avg = sum(r.rating for r in ratings) / len(ratings)

    user = db.query(models.User).filter(
        models.User.id == user_id
    ).first()

    user.rating = round(avg, 2)

    db.commit()

    return {"message": "Collaborator rated successfully"}
# ==========================
# MARK PROJECT COMPLETED
# ==========================
@app.post("/projects/{project_id}/complete")
def complete_project(project_id: int,
                     db: Session = Depends(get_db),
                     current_user: models.User = Depends(get_current_user)):

    project = db.query(models.Project).filter(
        models.Project.id == project_id
    ).first()

    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    if project.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Only owner can complete project")

    project.status = "completed"
    db.commit()

    return {"message": "Project marked as completed"}

# ==========================
# GET PROJECT DETAIL
# ==========================
@app.get("/projects/{project_id}")
def get_project_detail(project_id: int,
                       db: Session = Depends(get_db),
                       current_user: models.User = Depends(get_current_user)):

    project = db.query(models.Project).filter(
        models.Project.id == project_id
    ).first()

    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    # Owner
    owner = db.query(models.User).filter(
        models.User.id == project.owner_id
    ).first()

    # Collaborators
    collaborators = db.query(models.ProjectCollaborator).filter(
        models.ProjectCollaborator.project_id == project_id
    ).all()

    collaborator_list = []

    for collab in collaborators:
        user = db.query(models.User).filter(
            models.User.id == collab.user_id
        ).first()

        if user:
            collaborator_list.append({
                "id": user.id,
                "username": user.username,
                "rating": user.rating,
                "experience": user.experience
            })

    # Determine current user role
    role = "owner" if project.owner_id == current_user.id else "collaborator"
    # Check if already rated
    already_rated = db.query(models.ProjectRating).filter(
    models.ProjectRating.project_id == project_id,
    models.ProjectRating.user_id == project.owner_id
).first() is not None
    return {
    "id": project.id,
    "title": project.title,
    "description": project.description,
    "required_skills": project.required_skills,
    "status": project.status,
    "rating": project.rating,
    "owner": {
        "id": owner.id,
        "username": owner.username
    } if owner else None,
    "collaborators": collaborator_list,
    "your_role": role,
    "already_rated": already_rated
}
# ==========================
# MARK NOTIFICATIONS AS READ
# ==========================
@app.put("/notifications/read-all")
def mark_notifications_read(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    db.query(models.Notification).filter(
        models.Notification.user_id == current_user.id,
        models.Notification.is_read == False
    ).update({"is_read": True})

    db.commit()

    return {"message": "Marked as read"}
# ==========================
# Notifications
# ==========================
@app.get("/notifications/me")
def get_notifications(
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    notifications = db.query(models.Notification).filter(
        models.Notification.user_id == current_user.id
    ).order_by(models.Notification.created_at.desc()).all()

    return notifications
# ==========================
# REJECT INVITE
# ==========================
@app.post("/invites/{invite_id}/reject")
def reject_invite(invite_id: int,
                  db: Session = Depends(get_db),
                  current_user: models.User = Depends(get_current_user)):

    invite = db.query(models.ProjectInvite).filter(
        models.ProjectInvite.id == invite_id
    ).first()

    if not invite:
        raise HTTPException(status_code=404, detail="Invite not found")

    if invite.invited_user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    if invite.status != "pending":
        raise HTTPException(status_code=400, detail="Already processed")

    invite.status = "rejected"
    db.commit()

    return {"message": "Invite rejected"}



# ==========================
# WEBSOCKET CHAT SYSTEM
# ==========================




class ConnectionManager:
    def __init__(self):
        # project_id -> list of active connections
        self.active_connections: Dict[int, List[WebSocket]] = {}

    async def connect(self, project_id: int, websocket: WebSocket):
        await websocket.accept()

        if project_id not in self.active_connections:
            self.active_connections[project_id] = []

        self.active_connections[project_id].append(websocket)

    def disconnect(self, project_id: int, websocket: WebSocket):
        if project_id in self.active_connections:
            if websocket in self.active_connections[project_id]:
                self.active_connections[project_id].remove(websocket)

            # Clean empty rooms
            if not self.active_connections[project_id]:
                del self.active_connections[project_id]

    async def broadcast(self, project_id: int, message: dict):
        if project_id in self.active_connections:
            for connection in self.active_connections[project_id]:
                await connection.send_text(json.dumps(message))


manager = ConnectionManager()


@app.websocket("/ws/chat/{project_id}")
async def websocket_chat(websocket: WebSocket, project_id: int):
    await manager.connect(project_id, websocket)

    try:
        while True:
            data = await websocket.receive_text()

            try:
                parsed = json.loads(data)

                sender = parsed.get("sender")
                message_text = parsed.get("message")

                # Basic validation
                if not sender or not message_text:
                    continue

                message_payload = {
                    "sender": sender,
                    "message": message_text
                }

                # 🔥 SAVE MESSAGE TO DATABASE
                db = SessionLocal()

                new_message = models.ChatMessage(
                    project_id=project_id,
                    sender=sender,
                    message=message_text
                )

                db.add(new_message)

                # 🔔 Create notification for project owner
                # Get sender user
                sender_user = db.query(models.User).filter(
                    models.User.username == sender
                ).first()

                sender_id = sender_user.id if sender_user else None

                # 🔔 Notify everyone except sender (including owner)
                project = db.query(models.Project).filter(
                    models.Project.id == project_id
                ).first()

                if project:
                    collaborators = db.query(models.ProjectCollaborator).filter(
                        models.ProjectCollaborator.project_id == project_id
                    ).all()

                    notified_users = set()

                    # Notify collaborators
                    for collab in collaborators:
                        if collab.user_id != sender_id:
                            db.add(models.Notification(
                                user_id=collab.user_id,
                                type="message",
                                message=f"{sender} sent you a message in {project.title}"
                            ))
                            notified_users.add(collab.user_id)

                    # Notify owner (only if not already notified)
                    if project.owner_id != sender_id and project.owner_id not in notified_users:
                        db.add(models.Notification(
                            user_id=project.owner_id,
                            type="message",
                            message=f"{sender} sent you a message in {project.title}"
                        ))

                db.commit()

                # 🔥 BROADCAST TO ROOM
                await manager.broadcast(project_id, message_payload)

            except Exception as e:
                print("Chat processing error:", e)
                continue

    except WebSocketDisconnect:
        manager.disconnect(project_id, websocket)
# ==========================
# GET CHAT HISTORY
# ==========================

@app.get("/projects/{project_id}/messages")
def get_chat_history(
    project_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):

    messages = db.query(models.ChatMessage).filter(
        models.ChatMessage.project_id == project_id
    ).order_by(models.ChatMessage.created_at).all()

    return [
        {
            "id": msg.id,
            "sender": msg.sender,
            "message": msg.message,
            "created_at": msg.created_at
        }
        for msg in messages
    ]
# ==========================
# Blog
# ==========================
from pydantic import BaseModel

class BlogCreate(BaseModel):
    title: str
    excerpt: str
    category: str
    content: str


@app.post("/blogs")
def create_blog(
    blog: BlogCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    profanity.load_censor_words()

    full_text = f"{blog.title} {blog.excerpt} {blog.content}"

    word_count = len(blog.content.strip().split())

    if word_count < 50:
        raise HTTPException(
            status_code=400,
            detail="Blog content must contain at least 50 words."
        )

    if profanity.contains_profanity(full_text):
        raise HTTPException(
            status_code=400,
            detail="Inappropriate language detected. Please revise your content."
        )

    new_blog = models.Blog(
        title=blog.title,
        excerpt=blog.excerpt,
        category=blog.category,
        content=blog.content,
        author=current_user.username,
    )

    db.add(new_blog)
    db.commit()
    db.refresh(new_blog)

    return new_blog
@app.get("/blogs")
def get_blogs(db: Session = Depends(get_db)):
    return db.query(models.Blog).order_by(models.Blog.id.desc()).all()
# ==========================
# UPDATE FULL PROFILE
# ==========================

from typing import Optional

class UserUpdate(BaseModel):
    username: str
    experience: int
    skills: str
    about: Optional[str] = None


@app.put("/me")
def update_profile(
    payload: UserUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    current_user.username = payload.username
    current_user.experience = payload.experience
    current_user.skills = payload.skills
    current_user.about = payload.about

    db.commit()
    db.refresh(current_user)

    return {"message": "Profile updated successfully"}
# ==========================
# GET LEARNING POSTS
# ==========================
@app.get("/learning")
def get_learning_posts(db: Session = Depends(get_db),
                       current_user: models.User = Depends(get_current_user)):

    posts = db.query(models.LearningPost).order_by(
        models.LearningPost.created_at.desc()
    ).all()

    result = []

    for post in posts:
        result.append({
            "id": post.id,
            "title": post.title,
            "description": post.description,
            "video_url": post.video_url,
            "skill_tag": post.skill_tag,
            "username": post.user.username if post.user else "Unknown"
        })

    return result





class LearningCreate(BaseModel):
    title: str
    description: str
    video_url: str
    skill_tag: str


# ==========================
# CREATE LEARNING POST
# ==========================
@app.post("/learning")
def create_learning_post(data: LearningCreate,
                         db: Session = Depends(get_db),
                         current_user: models.User = Depends(get_current_user)):

    new_post = models.LearningPost(
        title=data.title,
        description=data.description,
        video_url=data.video_url,
        skill_tag=data.skill_tag,
        user_id=current_user.id
    )

    db.add(new_post)
    db.commit()
    db.refresh(new_post)

    return {"message": "Learning post created"}
@app.put("/me/profile-image")
def upload_profile_image(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_user)
):
    file_location = f"uploads/{file.filename}"

    with open(file_location, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    current_user.profile_image = file_location
    db.commit()

    return {"message": "Profile image updated"}


@app.get("/test-upload")
def test_upload():
    return {"message": "upload route exists"}

