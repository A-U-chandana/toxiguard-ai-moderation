
def calculate_toxicity(text):

    toxic_words = [
        "stupid",
        "idiot",
        "hate",
        "kill",
        "ugly",
        "dumb",
        "fool",
        "loser"
    ]

    text = text.lower()

    score = 0

    for word in toxic_words:

        if word in text:
            score += 15

    if score > 100:
        score = 100

    return score