
#    https://colab.research.google.com/drive/1EJoQ4Y61w8TYjzHNEb_KbILWdDmvE-dh

import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report
import joblib

df = pd.read_csv("/content/drive/MyDrive/EmotionDetection.csv")
print("Shape:", df.shape)
print(df.head())

X_train, X_test, y_train, y_test = train_test_split(
    df['text'], df['Emotion'], test_size=0.2, random_state=42
)

vectorizer = TfidfVectorizer()
X_train_tfidf = vectorizer.fit_transform(X_train)
X_test_tfidf = vectorizer.transform(X_test)

model = LogisticRegression(max_iter=1000)
model.fit(X_train_tfidf, y_train)

y_pred = model.predict(X_test_tfidf)
print("Report:\n")
print(classification_report(y_test, y_pred))

joblib.dump(model, "emotion_model.pkl")
joblib.dump(vectorizer, "vectorizer.pkl")
print("Model and vectorizer saved.")

from google.colab import files

files.download("emotion_model.pkl")
files.download("vectorizer.pkl")
