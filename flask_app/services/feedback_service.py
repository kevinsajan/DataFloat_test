from models.feedback import Feedback
from repositories.feedback_repository import create_feedback
from ml.predictor import predict_emotion

def submit_feedback(username, rating, comments):
    sentiment = predict_emotion(comments)
    feedback = Feedback(username=username, rating=rating, comments=comments, sentiment=sentiment)
    create_feedback(feedback)
    return {"message": "Feedback submitted", "sentiment": sentiment}, 201

