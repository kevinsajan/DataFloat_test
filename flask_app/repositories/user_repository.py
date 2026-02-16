from models.user import User
from db_setup import db

def get_user_by_userid(username):
    return User.query.filter_by(username=username).first()

def create_user(user):
    db.session.add(user)
    db.session.commit()

def user_has_role(username, role_name):
    user = get_user_by_userid(username)
    if not user:
        return False
    return any(r.role_name == role_name for r in user.roles)

