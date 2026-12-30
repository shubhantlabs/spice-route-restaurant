"""Application settings, read from environment variables."""

import os


class Config:
    """All Spice Route settings in one readable place."""

    APP_NAME = os.getenv("APP_NAME", "Spice Route")
    PORT = int(os.getenv("APP_PORT", "5000"))
    DATABASE_PATH = os.getenv("DATABASE_PATH", "database/spice-route-restaurant.db")
