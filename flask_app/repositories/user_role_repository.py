from models.user_role import UserRole
from db_setup import db

def assign_role_to_user(username, role_id):
    existing = UserRole.query.filter_by(username=username, role_id=role_id).first()
    if not existing:
        db.session.add(UserRole(username=username, role_id=role_id))
        db.session.commit()

