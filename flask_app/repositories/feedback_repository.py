from models.feedback import Feedback
from models.user import User
from db_setup import db
from sqlalchemy import func, case

def create_feedback(feedback):
    db.session.add(feedback)
    db.session.commit()

def get_all_feedbacks():
    return Feedback.query.all()

def get_all_feedbacks_joined():
    """Return feedback rows joined with user info."""
    q = (
        db.session.query(
            Feedback.feedback_id,
            
            User.username,
            Feedback.rating,
            Feedback.comments,
            Feedback.sentiment,
            Feedback.created_at
        )
        .join(User, User.username == Feedback.username)
        .order_by(Feedback.created_at.desc())
    )
    return q.all()

def get_feedback_summary():
    """Return aggregate stats for admin dashboard."""
    total = db.session.query(func.count(Feedback.feedback_id)).scalar() or 0
    avg_rating = db.session.query(func.avg(Feedback.rating)).scalar()
    avg_rating = float(avg_rating) if avg_rating is not None else None

    per_sentiment = (
        db.session.query(
            Feedback.sentiment,
            func.count(Feedback.feedback_id)
        )
        .group_by(Feedback.sentiment)
        .all()
    )
    sentiment_counts = {s or "unknown": c for s, c in per_sentiment}

    # Ratings distribution (optional)
    per_rating = (
        db.session.query(
            Feedback.rating,
            func.count(Feedback.feedback_id)
        )
        .group_by(Feedback.rating)
        .all()
    )
    rating_counts = {int(r): c for r, c in per_rating}

    return {
        "total_feedback": total,
        "average_rating": avg_rating,
        "sentiment_counts": sentiment_counts,
        "rating_counts": rating_counts,
    }

