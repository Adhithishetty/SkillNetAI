from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from database import Base
from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Boolean



class LearningPost(Base):
    __tablename__ = "learning_posts"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(String, nullable=True)
    video_url = Column(String, nullable=False)
    skill_tag = Column(String, nullable=True)

    user_id = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User")


# ==========================
# User Model
# ==========================
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    username = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password = Column(String, nullable=False)

    college = Column(String, nullable=True)
    skills = Column(String, nullable=True)
    about = Column(String, nullable=True)
    experience = Column(Integer, default=0)
    

    rating = Column(Float, default=0.0)
    created_at = Column(DateTime, default=datetime.utcnow)

    # 🔗 Owner Projects
    projects = relationship(
        "Project",
        back_populates="owner",
        cascade="all, delete"
    )

    # 🔗 Invites received
    invites = relationship(
        "ProjectInvite",
        back_populates="invited_user",
        cascade="all, delete"
    )

    # 🔗 Collaborations
    collaborations = relationship(
        "ProjectCollaborator",
        back_populates="user",
        cascade="all, delete"
    )


# ==========================
# Project Model
# ==========================
class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String, nullable=False)
    description = Column(String, nullable=True)
    required_skills = Column(String, nullable=True)

    status = Column(String, default="ongoing")
    stars = Column(String, default="⭐")
    rating = Column(Float, default=0.0)

    owner_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))
    created_at = Column(DateTime, default=datetime.utcnow)

    owner = relationship("User", back_populates="projects")

    invites = relationship(
        "ProjectInvite",
        back_populates="project",
        cascade="all, delete"
    )

    collaborators = relationship(
        "ProjectCollaborator",
        back_populates="project",
        cascade="all, delete"
    )


# ==========================
# Project Invite Model
# ==========================
class ProjectInvite(Base):
    __tablename__ = "project_invites"

    id = Column(Integer, primary_key=True, index=True)

    project_id = Column(Integer, ForeignKey("projects.id", ondelete="CASCADE"))
    invited_user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))

    status = Column(String, default="pending")
    created_at = Column(DateTime, default=datetime.utcnow)

    project = relationship("Project", back_populates="invites")
    invited_user = relationship("User", back_populates="invites")


# ==========================
# Project Collaborator Model
# ==========================
class ProjectCollaborator(Base):
    __tablename__ = "project_collaborators"

    id = Column(Integer, primary_key=True, index=True)

    project_id = Column(Integer, ForeignKey("projects.id", ondelete="CASCADE"))
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))

    joined_at = Column(DateTime, default=datetime.utcnow)

    project = relationship("Project", back_populates="collaborators")
    user = relationship("User", back_populates="collaborations")

    # ==========================
    # Project Rating Model
    # ==========================
class ProjectRating(Base):
    __tablename__ = "project_ratings"

    id = Column(Integer, primary_key=True, index=True)

    project_id = Column(Integer, ForeignKey("projects.id", ondelete="CASCADE"))
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))

    rating = Column(Integer)  # 1 to 5

    created_at = Column(DateTime, default=datetime.utcnow)

# ==========================
# Chat Message Model
# ==========================

class ChatMessage(Base):
    __tablename__ = "chat_messages"

    id = Column(Integer, primary_key=True, index=True)

    project_id = Column(Integer, ForeignKey("projects.id", ondelete="CASCADE"))
    sender = Column(String, nullable=False)
    message = Column(String, nullable=False)

    created_at = Column(DateTime, default=datetime.utcnow)
# ==========================
# Notification Model
# ==========================

class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer)
    type = Column(String)
    message = Column(String)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
# # ==========================
# # Blog Model
# # ==========================
class Blog(Base):
    __tablename__ = "blogs"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String, nullable=False)
    excerpt = Column(String, nullable=True)
    category = Column(String, nullable=True)
    content = Column(String, nullable=False)

    author = Column(String)

    created_at = Column(DateTime, default=datetime.utcnow)



# from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
# from sqlalchemy.orm import relationship
# from database import Base
# from datetime import datetime


# # ==========================
# # User Model
# # ==========================
# class User(Base):
#     __tablename__ = "users"

#     id = Column(Integer, primary_key=True, index=True)

#     username = Column(String, nullable=False)
#     email = Column(String, unique=True, index=True, nullable=False)

#     password = Column(String, nullable=False)  # 🔐 hashed password

#     college = Column(String, nullable=True)
#     skills = Column(String, nullable=True)  # comma separated
#     experience = Column(Integer, default=0)

#     rating = Column(Float, default=0.0)

#     created_at = Column(DateTime, default=datetime.utcnow)

#     # 🔗 One-to-Many: User -> Projects (Owner)
#     projects = relationship(
#         "Project",
#         back_populates="owner",
#         cascade="all, delete"
#     )

#     # 🔗 One-to-Many: User -> Invites received
#     invites = relationship(
#         "ProjectInvite",
#         back_populates="invited_user",
#         cascade="all, delete"
#     )
#     # 🔗 User -> Collaborations
# collaborations = relationship(
#     "ProjectCollaborator",
#     back_populates="user",
#     cascade="all, delete"
# )


# # ==========================
# # Project Model
# # ==========================
# class Project(Base):
#     __tablename__ = "projects"

#     id = Column(Integer, primary_key=True, index=True)

#     title = Column(String, nullable=False)
#     description = Column(String, nullable=True)
#     required_skills = Column(String, nullable=True)

#     status = Column(String, default="ongoing")  # ongoing / completed
#     stars = Column(String, default="⭐")
#     rating = Column(Float, default=0.0)

#     owner_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))

#     created_at = Column(DateTime, default=datetime.utcnow)

#     # 🔗 Relationship Back to Owner
#     owner = relationship("User", back_populates="projects")

#     # 🔗 One-to-Many: Project -> Invites
#     invites = relationship(
#         "ProjectInvite",
#         back_populates="project",
#         cascade="all, delete"
#     )


# # ==========================
# # Project Invite Model
# # ==========================
# class ProjectInvite(Base):
#     __tablename__ = "project_invites"

#     id = Column(Integer, primary_key=True, index=True)

#     project_id = Column(Integer, ForeignKey("projects.id", ondelete="CASCADE"))
#     invited_user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))

#     status = Column(String, default="pending")  # pending / accepted / rejected

#     created_at = Column(DateTime, default=datetime.utcnow)

#     # ==========================
# # Project Collaborator Model
# # ==========================
# class ProjectCollaborator(Base):
#     __tablename__ = "project_collaborators"

#     id = Column(Integer, primary_key=True, index=True)

#     project_id = Column(Integer, ForeignKey("projects.id", ondelete="CASCADE"))
#     user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"))

#     joined_at = Column(DateTime, default=datetime.utcnow)

#     # 🔗 Relationships
#     project = relationship("Project", back_populates="collaborators")
#     user = relationship("User", back_populates="collaborations")

#     # 🔗 Relationships
#     project = relationship("Project", back_populates="invites")
#     invited_user = relationship("User", back_populates="invites")