import joblib

# Load Saved Model
model = joblib.load(
    "models/toxicity_model.pkl"
)

# Load Saved Vectorizer
vectorizer = joblib.load(
    "models/vectorizer.pkl"
)


def predict_toxicity(comment):

    # Convert comment to TF-IDF
    comment_vector = vectorizer.transform(
        [comment]
    )

    # Predict
    prediction = model.predict(
        comment_vector
    )[0]

    # Probability
    probability = model.predict_proba(
        comment_vector
    )[0][1]

    toxicity_score = float(
        round(probability * 100, 2)
    )

    return {
        "prediction": int(prediction),
        "toxicity_score": toxicity_score
    }