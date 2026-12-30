"""Order model — one row of the orders table."""

from app.models.base import BaseModel


class Order(BaseModel):
    table = "orders"
    fields = ['customer', 'phone', 'total', 'status']
