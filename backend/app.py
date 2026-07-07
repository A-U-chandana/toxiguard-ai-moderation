from ml_toxicity import predict_toxicity
from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from sentiment import analyze_sentiment
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)
CORS(app)

# ---------------- DATABASE CONNECTION ---------------- #

connection = mysql.connector.connect(
    host=os.getenv("DB_HOST"),
    user=os.getenv("DB_USER"),
    password=os.getenv("DB_PASSWORD"),
    database=os.getenv("DB_NAME")
)

cursor = connection.cursor()

# ---------------- SIGNUP ---------------- #

@app.route("/signup", methods=["POST"])
def signup():

    data = request.get_json()

    username = data["username"]
    email = data["email"]
    password = data["password"]

    query = """
    INSERT INTO users(username, email, password)
    VALUES (%s, %s, %s)
    """

    cursor.execute(query, (username, email, password))
    connection.commit()

    return jsonify({
        "message": "User registered successfully"
    })


# ---------------- LOGIN ---------------- #

@app.route("/login", methods=["POST"])
def login():

    data = request.get_json()

    email = data["email"]
    password = data["password"]

    query = """
    SELECT * FROM users
    WHERE email = %s AND password = %s
    """

    cursor.execute(query, (email, password))

    user = cursor.fetchone()

    if user:

        return jsonify({
            "success": True,
            "message": "Login successful",
            "role": user[4],
            "username": user[1]
        })

    return jsonify({
        "success": False,
        "message": "Invalid email or password"
    })


# ---------------- CREATE POST ---------------- #

@app.route("/create-post", methods=["POST"])
def create_post():

    data = request.get_json()

    username = data["username"]
    content = data["content"]

    query = """
    INSERT INTO posts(username, content)
    VALUES (%s, %s)
    """

    cursor.execute(query, (username, content))
    connection.commit()

    return jsonify({
        "message": "Post created successfully"
    })


# ---------------- GET POSTS ---------------- #

@app.route("/posts", methods=["GET"])
def get_posts():

    query = """
    SELECT * FROM posts
    ORDER BY id DESC
    """

    cursor.execute(query)

    posts = cursor.fetchall()

    result = []

    for post in posts:

        result.append({
            "id": post[0],
            "username": post[1],
            "content": post[2]
        })

    return jsonify(result)


# ---------------- ADD COMMENT + SENTIMENT ---------------- #

@app.route("/add-comment", methods=["POST"])
def add_comment():

    data = request.get_json()

    post_id = data["post_id"]
    username = data["username"]
    comment_text = data["comment_text"]

    # Sentiment Analysis
    sentiment = analyze_sentiment(comment_text)

    # ML Toxicity Prediction
    result = predict_toxicity(comment_text)

    toxicity_score = result["toxicity_score"]

    # Toxicity Category
    if toxicity_score <= 25:
        category = "Safe"

    elif toxicity_score <= 50:
        category = "Mild"

    elif toxicity_score <= 75:
        category = "Moderate"

    else:
        category = "Severe"

    # Auto Moderation
    if toxicity_score > 75:
        status = "Hidden"
    else:
        status = "Visible"

    query = """
    INSERT INTO comments(
        post_id,
        username,
        comment_text,
        sentiment,
        toxicity_score,
        category,
        status
    )
    VALUES (%s, %s, %s, %s, %s, %s, %s)
    """

    cursor.execute(
        query,
        (
            post_id,
            username,
            comment_text,
            sentiment,
            toxicity_score,
            category,
            status
        )
    )

    connection.commit()

    return jsonify({
        "message": "Comment added successfully",
        "sentiment": sentiment,
        "toxicity_score": toxicity_score,
        "category": category,
        "status": status
    })

# ---------------- DASHBOARD ---------------- #

# ---------------- DASHBOARD ---------------- #

# ---------------- DASHBOARD ---------------- #

@app.route("/dashboard", methods=["GET"])
def dashboard():

    # Total Posts
    cursor.execute(
        "SELECT COUNT(*) FROM posts"
    )
    total_posts = cursor.fetchone()[0]

    # Total Comments
    cursor.execute(
        "SELECT COUNT(*) FROM comments"
    )
    total_comments = cursor.fetchone()[0]

    # Hidden Comments
    cursor.execute("""
        SELECT COUNT(*)
        FROM comments
        WHERE status = 'Hidden'
    """)
    hidden_comments = cursor.fetchone()[0]

    # Average Toxicity
    cursor.execute("""
        SELECT AVG(toxicity_score)
        FROM comments
    """)
    avg_toxicity = cursor.fetchone()[0]

    if avg_toxicity is None:
        avg_toxicity = 0

    # ---------------- SENTIMENT DISTRIBUTION ---------------- #

    cursor.execute("""
        SELECT sentiment, COUNT(*)
        FROM comments
        GROUP BY sentiment
    """)

    sentiment_data = cursor.fetchall()

    sentiments = {
        "Positive": 0,
        "Negative": 0,
        "Neutral": 0
    }

    for row in sentiment_data:

        sentiments[row[0]] = row[1]

    # ---------------- MOST TOXIC COMMENT ---------------- #

    cursor.execute("""
        SELECT
            comment_text,
            toxicity_score
        FROM comments
        ORDER BY toxicity_score DESC
        LIMIT 1
    """)

    toxic_comment = cursor.fetchone()

    most_toxic_comment = ""
    most_toxic_score = 0

    if toxic_comment:

        most_toxic_comment = toxic_comment[0]
        most_toxic_score = toxic_comment[1]

    # ---------------- MOST ACTIVE USER ---------------- #

    cursor.execute("""
        SELECT
            username,
            COUNT(*) AS total_comments
        FROM comments
        WHERE username IS NOT NULL
        GROUP BY username
        ORDER BY total_comments DESC
        LIMIT 1
    """)

    active_user = cursor.fetchone()

    most_active_user = ""
    most_active_count = 0

    if active_user:

        most_active_user = active_user[0]
        most_active_count = active_user[1]

    # ---------------- RECENT COMMENTS OF MOST ACTIVE USER ---------------- #

    recent_comments = []

    if most_active_user:

        cursor.execute("""
            SELECT comment_text
            FROM comments
            WHERE username = %s
            ORDER BY id DESC
            LIMIT 5
        """, (most_active_user,))

        user_comments = cursor.fetchall()

        for comment in user_comments:

            recent_comments.append(
                comment[0]
            )

    # ---------------- TOXICITY CATEGORY COUNTS ---------------- #

    cursor.execute("""
        SELECT
            category,
            COUNT(*)
        FROM comments
        GROUP BY category
    """)

    category_data = cursor.fetchall()

    tox_categories = {
        "Safe": 0,
        "Mild": 0,
        "Moderate": 0,
        "Severe": 0
    }

    for row in category_data:

        tox_categories[row[0]] = row[1]

    # ---------------- RESPONSE ---------------- #

    return jsonify({

        "total_posts": total_posts,

        "total_comments": total_comments,

        "hidden_comments": hidden_comments,

        "avg_toxicity": round(
            avg_toxicity,
            2
        ),

        "most_toxic_comment": most_toxic_comment,

        "most_toxic_score": most_toxic_score,

        "most_active_user": most_active_user,

        "most_active_count": most_active_count,

        "recent_comments": recent_comments,

        "tox_categories": tox_categories,

        "sentiments": sentiments

    })

# ---------------- GET ALL COMMENTS ---------------- #

@app.route("/comments", methods=["GET"])
def get_comments():

    cursor.execute("""
        SELECT
            id,
            comment_text,
            sentiment,
            toxicity_score,
            category,
            status
        FROM comments
        ORDER BY id DESC
    """)

    comments = cursor.fetchall()

    result = []

    for comment in comments:

        result.append({
            "id": comment[0],
            "comment_text": comment[1],
            "sentiment": comment[2],
            "toxicity_score": comment[3],
            "category": comment[4],
            "status": comment[5]
        })

    return jsonify(result)


# ---------------- HIDE COMMENT ---------------- #

@app.route("/hide-comment/<int:comment_id>", methods=["PUT"])
def hide_comment(comment_id):

    query = """
    UPDATE comments
    SET status = 'Hidden'
    WHERE id = %s
    """

    cursor.execute(
        query,
        (comment_id,)
    )

    connection.commit()

    return jsonify({
        "message": "Comment hidden successfully"
    })


# ---------------- DELETE COMMENT ---------------- #

@app.route("/delete-comment/<int:comment_id>", methods=["DELETE"])
def delete_comment(comment_id):

    query = """
    DELETE FROM comments
    WHERE id = %s
    """

    cursor.execute(
        query,
        (comment_id,)
    )

    connection.commit()

    return jsonify({
        "message": "Comment deleted successfully"
    })


# ---------------- TOXIC USER RANKING ---------------- #

@app.route("/toxic-users", methods=["GET"])
def toxic_users():

    cursor.execute("""
        SELECT
            username,
            AVG(toxicity_score) AS avg_toxicity
        FROM comments
        GROUP BY username
        ORDER BY avg_toxicity DESC
        LIMIT 10
    """)

    users = cursor.fetchall()

    result = []

    for user in users:

        result.append({
            "username": user[0],
            "avg_toxicity": round(user[1], 2)
        })

    return jsonify(result)

# ---------------- HIDDEN COMMENTS ---------------- #

@app.route("/hidden-comments", methods=["GET"])
def hidden_comments():

    cursor.execute("""
        SELECT
            id,
            username,
            comment_text,
            toxicity_score,
            category
        FROM comments
        WHERE status='Hidden'
        ORDER BY toxicity_score DESC
    """)

    comments = cursor.fetchall()

    result = []

    for comment in comments:

        result.append({
            "id": comment[0],
            "username": comment[1],
            "comment_text": comment[2],
            "toxicity_score": comment[3],
            "category": comment[4]
        })

    return jsonify(result)

@app.route("/user-comments/<username>", methods=["GET"])
def user_comments(username):

    cursor.execute("""
        SELECT
            c.comment_text,
            c.category,
            c.toxicity_score,
            c.status,
            p.content
        FROM comments c
        JOIN posts p
        ON c.post_id = p.id
        WHERE c.username = %s
        ORDER BY c.id DESC
    """, (username,))

    rows = cursor.fetchall()

    result = []

    for row in rows:

        result.append({
            "comment_text": row[0],
            "category": row[1],
            "toxicity_score": row[2],
            "status": row[3],
            "post_content": row[4]
        })

    return jsonify(result)

# ---------------- SAFEST USERS ---------------- #

@app.route("/safest-users", methods=["GET"])
def safest_users():

    cursor.execute("""
        SELECT
            username,
            AVG(toxicity_score) AS avg_toxicity
        FROM comments
        WHERE username IS NOT NULL
        GROUP BY username
        ORDER BY avg_toxicity ASC
        LIMIT 10
    """)

    users = cursor.fetchall()

    result = []

    for user in users:

        result.append({
            "username": user[0],
            "avg_toxicity": round(
                float(user[1]),
                2
            )
        })

    return jsonify(result)

@app.route("/profile/<username>", methods=["GET"])
def profile(username):

    cursor.execute("""
        SELECT email
        FROM users
        WHERE username=%s
    """, (username,))

    user = cursor.fetchone()

    email = user[0] if user else ""

    cursor.execute("""
        SELECT COUNT(*)
        FROM comments
        WHERE username=%s
    """, (username,))

    total_comments = cursor.fetchone()[0]

    cursor.execute("""
        SELECT COUNT(*)
        FROM comments
        WHERE username=%s
        AND status='Visible'
    """, (username,))

    visible_comments = cursor.fetchone()[0]

    cursor.execute("""
        SELECT COUNT(*)
        FROM comments
        WHERE username=%s
        AND status='Hidden'
    """, (username,))

    hidden_comments = cursor.fetchone()[0]

    cursor.execute("""
        SELECT AVG(toxicity_score)
        FROM comments
        WHERE username=%s
    """, (username,))

    avg_toxicity = cursor.fetchone()[0]

    if avg_toxicity is None:
        avg_toxicity = 0

    return jsonify({
        "username": username,
        "email": email,
        "total_comments": total_comments,
        "visible_comments": visible_comments,
        "hidden_comments": hidden_comments,
        "avg_toxicity": round(avg_toxicity, 2)
    })
    
# ---------------- RUN APP ---------------- #

if __name__ == "__main__":
    app.run(debug=True)