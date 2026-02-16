from flask import Flask
from flask_cors import CORS
from config import Config
from db_setup import db
from controllers.auth_controller import auth_bp
from controllers.feedback_controller import feedback_bp
from controllers.admin_controller import admin_bp
from services.auth_service import init_roles_and_admin

app = Flask(__name__)
app.config.from_object(Config)
CORS(app)

db.init_app(app)

with app.app_context():
    db.create_all()
    init_roles_and_admin()

app.register_blueprint(auth_bp)
app.register_blueprint(feedback_bp)
app.register_blueprint(admin_bp)  

if __name__ == "__main__":
    app.run(debug=True)

