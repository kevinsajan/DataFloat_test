from werkzeug.security import generate_password_hash, check_password_hash
from models.user import User
from models.role import Role
from repositories.user_repository import get_user_by_userid, create_user
from repositories.role_repository import get_role_by_name, create_role
from repositories.user_role_repository import assign_role_to_user
from db_setup import db

def init_roles_and_admin():
    """Initialize default roles and static admin user."""
    for role_name in ["admin", "user"]:
        if not get_role_by_name(role_name):
            create_role(Role(role_name=role_name))

    admin_id = "static admin"
    if not get_user_by_userid(admin_id):
        admin_user = User(
            
            username="static admin",
            password_hash=generate_password_hash("admin123")
        )
        create_user(admin_user)
        admin_role = get_role_by_name("admin")
        assign_role_to_user(admin_id, admin_role.role_id)

def signup(username, password):
    if get_user_by_userid(username):
        return {"error": "Email already exists"}, 400

    hashed_pw = generate_password_hash(password)
    user = User(username=username, password_hash=hashed_pw)
    create_user(user)

    user_role = get_role_by_name("user")
    if user_role:
        assign_role_to_user(username, user_role.role_id)

    return {"message": "User registered successfully"}, 201

def login(username, password):
    user = get_user_by_userid(username)
    if not user or not check_password_hash(user.password_hash, password):
        return {"error": "Invalid credentials"}, 401

    roles = [role.role_name for role in user.roles]
    return {
        "message": "Login successful",
        "username": user.username,
        "roles": roles
    }, 200

