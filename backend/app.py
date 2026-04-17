from flask import Flask
from flask_cors import CORS
from models import create_tables
from routes import routes

app = Flask(__name__)

CORS(app, resources={r"/*": {"origins": "*"}})

create_tables()

app.register_blueprint(routes)

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5001, debug=True)