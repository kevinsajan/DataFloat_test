import joblib
import os

MODEL_PATH = os.path.join(os.path.dirname(__file__), "emotion_model.pkl")
VECTORIZER_PATH = os.path.join(os.path.dirname(__file__), "vectorizer.pkl")

vectorizer = joblib.load(VECTORIZER_PATH)
model = joblib.load(MODEL_PATH)

def predict_emotion(text):
    text_tfidf = vectorizer.transform([text])
    return model.predict(text_tfidf)[0]

