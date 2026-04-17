from flask import Blueprint, request, jsonify
from database import get_connection
from flask import request, jsonify
routes = Blueprint("routes", __name__)

# Add item
@routes.route("/add", methods=["POST"])
def add_item():
    data = request.get_json()
    print("BACKEND RECEIVED:", data)  # 🔥 IMPORTANT

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO items (name, category, priority) VALUES (%s, %s, %s)",
        (data["name"], data["category"], data.get("priority", "Medium"))
    )

    conn.commit()
    conn.close()

    return {"message": "Item added successfully"}
@routes.route("/items", methods=["GET"])
def get_items():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM items")
    items = cursor.fetchall()

    conn.close()
    return jsonify(items)
@routes.route("/delete/<int:id>", methods=["DELETE"])
def delete_item(id):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM items WHERE id=%s", (id,))
    
    conn.commit()
    conn.close()

    return {"message": "Deleted"}
@routes.route("/update/<int:id>", methods=["PUT"])
def update_item(id):
    data = request.get_json()
    print("UPDATE DATA:", data)  # ✅ DEBUG

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute(
        "UPDATE items SET name=%s, category=%s, priority=%s WHERE id=%s",
        (
            data.get("name"),
            data.get("category"),
            data.get("priority", "Medium"),
            id
        )
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "Item updated successfully"})
@routes.route("/login", methods=["POST"])

#def login():
    #username = data.get("username")
    #password = data.get("password")

    
    #if username == "admin" and password == "123":
        #return jsonify({"status": "Login success"})
    #else:
        #return jsonify({"status": "Invalid credentials"})
def login():
    try:
        data = request.get_json()
        print("DATA RECEIVED:", data)   # ✅ Debug

        if not data:
            return jsonify({"status": "No data received"}), 400

        username = data.get("username")
        password = data.get("password")

        # Simple login check
        if username == "admin" and password == "123":
            return jsonify({"status": "Login success"}), 200
        else:
            return jsonify({"status": "Invalid credentials"}), 401

    except Exception as e:
        print("ERROR:", str(e))   
        return jsonify({"status": "Server error"}), 500
