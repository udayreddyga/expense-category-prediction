import pandas as pd
import joblib
from pymongo import MongoClient
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.linear_model import LogisticRegression

client = MongoClient("mongodb://127.0.0.1:27017/")
db = client["expense_db"]
data = list(db.feedback.find({}, {"_id": 0}))

df = pd.DataFrame(data)
X = df["description"]
y = df["corrected"]

vectorizer = CountVectorizer()
X_vec = vectorizer.fit_transform(X)

model = LogisticRegression()
model.fit(X_vec, y)

joblib.dump(model, "model.pkl")
joblib.dump(vectorizer, "vectorizer.pkl")

print("Model retrained successfully")
