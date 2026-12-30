"""API routes — JSON endpoints for every resource."""

from flask import Blueprint

from app.controllers.dish_controller import DishController
from app.controllers.order_controller import OrderController
from app.controllers.booking_controller import BookingController

api = Blueprint("api", __name__, url_prefix="/api")

RESOURCES = {
    "dishes": DishController,
    "orders": OrderController,
    "bookings": BookingController,
}


def register_resource(name, controller):
    """Create the five standard CRUD routes for one resource."""
    api.add_url_rule(f"/{name}", f"{name}_index", controller.index, methods=["GET"])
    api.add_url_rule(f"/{name}", f"{name}_store", controller.store, methods=["POST"])
    api.add_url_rule(f"/{name}/<int:row_id>", f"{name}_show", controller.show, methods=["GET"])
    api.add_url_rule(f"/{name}/<int:row_id>", f"{name}_update", controller.update, methods=["PUT"])
    api.add_url_rule(f"/{name}/<int:row_id>", f"{name}_destroy", controller.destroy, methods=["DELETE"])


for resource_name, resource_controller in RESOURCES.items():
    register_resource(resource_name, resource_controller)
