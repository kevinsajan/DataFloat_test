from flask import Blueprint, request
from services.admin_service import admin_list_feedbacks, admin_summary

admin_bp = Blueprint("admin", __name__)

@admin_bp.route("/admin/feedbacks", methods=["GET"])
def list_feedbacks_route():
    requester_email = request.headers.get("X-User-Email")
    return admin_list_feedbacks(requester_email)

@admin_bp.route("/admin/summary", methods=["GET"])
def summary_route():
    requester_email = request.headers.get("X-User-Email")
    return admin_summary(requester_email)

