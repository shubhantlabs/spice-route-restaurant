"""
Spice Route entry point.

Run with:  python run.py
Then open http://127.0.0.1:5000
"""

from app import create_app
from app.config import Config

app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=Config.PORT, debug=True)
