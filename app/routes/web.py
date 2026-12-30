"""Web routes — pages a person opens in the browser."""

import os

from flask import Blueprint, send_from_directory

web = Blueprint("web", __name__)
PROJECT_ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


@web.route("/")
def home():
    """Show the Spice Route home page."""
    return send_from_directory(PROJECT_ROOT, "index.html")


@web.route("/admin/")
def admin():
    """Show the Spice Route admin dashboard."""
    return send_from_directory(os.path.join(PROJECT_ROOT, "admin"), "index.html")
