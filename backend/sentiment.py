
from textblob import TextBlob

def analyze_sentiment(text):

    # Calculate sentiment polarity
    polarity = TextBlob(text).sentiment.polarity

    # Positive sentiment
    if polarity > 0:
        return "Positive"

    # Negative sentiment
    elif polarity < 0:
        return "Negative"

    # Neutral sentiment
    else:
        return "Neutral"


# Test Section (optional)
if __name__ == "__main__":

    print(analyze_sentiment("I love this project"))
    print(analyze_sentiment("This project is terrible"))
    print(analyze_sentiment("This is a project"))