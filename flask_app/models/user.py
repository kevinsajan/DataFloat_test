from db_setup import db
from datetime import datetime

class User(db.Model):
    __tablename__ = 'users'
    username = db.Column(db.String, primary_key=True)
    password_hash = db.Column(db.String, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # Roles
    roles = db.relationship("Role", secondary="user_roles", back_populates="users")

