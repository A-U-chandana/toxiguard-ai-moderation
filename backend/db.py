import mysql.connector

connection = mysql.connector.connect(
    host="localhost",
    user="root",
    password="root",
    database="toxiguard"
)

print("Database Connected Successfully!")