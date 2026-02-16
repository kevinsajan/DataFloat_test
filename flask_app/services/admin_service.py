from repositories.user_repository import user_has_role
from repositories.feedback_repository import get_all_feedbacks_joined, get_feedback_summary

def ensure_admin(username):

    if not user_has_role(username, "admin"):
        return False, {"error": "Forbidden: admin only"}, 403
    return True, None, None

def admin_list_feedbacks(username):
    ok, err_body, err_code = ensure_admin(username)
    if not ok:
        return err_body, err_code

    rows = get_all_feedbacks_joined()
    # Shape rows into plain dicts for JSON
    data = [{
        "feedback_id": r.feedback_id,

        "username": r.username,
        "rating": r.rating,
        "comments": r.comments,
        "sentiment": r.sentiment,
        "created_at": r.created_at.isoformat() if r.created_at else None
    } for r in rows]
    return {"feedbacks": data}, 200

def admin_summary(username):
    ok, err_body, err_code = ensure_admin(username)
    if not ok:
        return err_body, err_code
    return get_feedback_summary(), 200

