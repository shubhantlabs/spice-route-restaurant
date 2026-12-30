"""OrderController — API actions for Order records."""

from app.controllers.base_controller import BaseController
from app.models.order import Order


class OrderController(BaseController):
    model = Order
