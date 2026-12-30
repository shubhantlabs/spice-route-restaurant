"""Shared database helpers used by every model."""

from app.database import get_connection


class BaseModel:
    """Simple readable CRUD for one database table."""

    table = ""
    fields = []

    @classmethod
    def all(cls):
        """Return every row in the table."""
        connection = get_connection()
        rows = connection.execute(f"SELECT * FROM {cls.table}").fetchall()
        connection.close()
        return [dict(row) for row in rows]

    @classmethod
    def find(cls, row_id):
        """Return one row by id, or None."""
        connection = get_connection()
        row = connection.execute(
            f"SELECT * FROM {cls.table} WHERE id = ?", (row_id,)
        ).fetchone()
        connection.close()
        return dict(row) if row else None

    @classmethod
    def create(cls, data):
        """Insert a new row using only the model's known fields."""
        values = {field: data.get(field) for field in cls.fields}
        columns = ", ".join(values.keys())
        placeholders = ", ".join("?" for _ in values)
        connection = get_connection()
        cursor = connection.execute(
            f"INSERT INTO {cls.table} ({columns}) VALUES ({placeholders})",
            list(values.values()),
        )
        connection.commit()
        new_id = cursor.lastrowid
        connection.close()
        return cls.find(new_id)

    @classmethod
    def update(cls, row_id, data):
        """Update the given fields of one row."""
        values = {field: data[field] for field in cls.fields if field in data}
        if not values:
            return cls.find(row_id)
        assignments = ", ".join(f"{field} = ?" for field in values)
        connection = get_connection()
        connection.execute(
            f"UPDATE {cls.table} SET {assignments} WHERE id = ?",
            [*values.values(), row_id],
        )
        connection.commit()
        connection.close()
        return cls.find(row_id)

    @classmethod
    def delete(cls, row_id):
        """Delete one row by id."""
        connection = get_connection()
        connection.execute(f"DELETE FROM {cls.table} WHERE id = ?", (row_id,))
        connection.commit()
        connection.close()
        return True
