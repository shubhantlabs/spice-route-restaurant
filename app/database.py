"""SQLite database connection and table creation."""

import os
import sqlite3

from app.config import Config

SCHEMA_FILE = os.path.join("database", "schema.sql")


def get_connection():
    """Open a database connection that returns rows as dictionaries."""
    connection = sqlite3.connect(Config.DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def init_database():
    """Create all tables from database/schema.sql (safe to run again)."""
    os.makedirs(os.path.dirname(Config.DATABASE_PATH), exist_ok=True)
    with open(SCHEMA_FILE, encoding="utf-8") as schema:
        sql = schema.read()
    connection = get_connection()
    connection.executescript(sql)
    connection.commit()
    connection.close()
