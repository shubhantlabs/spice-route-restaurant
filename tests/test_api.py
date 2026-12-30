"""Basic API tests for Spice Route. Run: python -m pytest tests/"""

import os
import tempfile

os.environ["DATABASE_PATH"] = os.path.join(tempfile.mkdtemp(), "test.db")

from app import create_app  # noqa: E402


def test_home_page():
    client = create_app().test_client()
    assert client.get("/").status_code == 200
