from flask import Blueprint, request
from services.auth_service import signup, login

auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/signup", methods=["POST"])
def signup_route():
    data = request.json
    return signup(data.get("username"), data.get("password"))

@auth_bp.route("/login", methods=["POST"])
def login_route():
    data = request.json
    return login(data.get("username"), data.get("password"))

