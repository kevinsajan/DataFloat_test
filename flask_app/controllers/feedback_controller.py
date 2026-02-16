from flask import Blueprint, request
from services.feedback_service import submit_feedback

feedback_bp = Blueprint("feedback", __name__)

@feedback_bp.route("/feedback", methods=["POST"])
def feedback_route():
    data = request.json
    return submit_feedback(data.get("username"), data.get("rating"), data.get("comments"))

