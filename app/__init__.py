"""Spice Route application factory (Python / Flask)."""

import os

from flask import Flask

from app.database import init_database
from app.routes.api import api
from app.routes.web import web


def create_app():
    project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    app = Flask(__name__, static_folder=project_root, static_url_path="/static")
    init_database()
    app.register_blueprint(web)
    app.register_blueprint(api)
    return app
