import joblib
import pandas as pd

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score

# ===============================
# LOAD DATASET
# ===============================

print("Loading Dataset...")

df = pd.read_csv("train.csv")

print("Dataset Loaded Successfully")
print("Total Records:", len(df))

# ===============================
# INPUT AND OUTPUT
# ===============================

X = df["comment_text"]
y = df["toxic"]

# ===============================
# TF-IDF VECTORIZATION
# ===============================

print("\nConverting Text To Features...")

vectorizer = TfidfVectorizer(
    max_features=5000,
    stop_words="english"
)

X_tfidf = vectorizer.fit_transform(X)

print("TF-IDF Shape:")
print(X_tfidf.shape)

# ===============================
# TRAIN TEST SPLIT
# ===============================

X_train, X_test, y_train, y_test = train_test_split(
    X_tfidf,
    y,
    test_size=0.2,
    random_state=42
)

print("\nTraining Data Shape:")
print(X_train.shape)

print("Testing Data Shape:")
print(X_test.shape)

# ===============================
# LOGISTIC REGRESSION MODEL
# ===============================

model = LogisticRegression(
    max_iter=1000
)

print("\nTraining Model...")

model.fit(
    X_train,
    y_train
)

print("Model Training Completed")

# ===============================
# PREDICTION
# ===============================

print("\nTesting Model...")

y_pred = model.predict(X_test)

# ===============================
# ACCURACY
# ===============================

accuracy = accuracy_score(
    y_test,
    y_pred
)

print(
    "\nModel Accuracy:",
    round(accuracy * 100, 2),
    "%"
)

# ===============================
# SAVE MODEL
# ===============================

joblib.dump(
    model,
    "toxicity_model.pkl"
)

joblib.dump(
    vectorizer,
    "vectorizer.pkl"
)

print("\nModel Saved Successfully")

print("Files Created:")
print("1. toxicity_model.pkl")
print("2. vectorizer.pkl")