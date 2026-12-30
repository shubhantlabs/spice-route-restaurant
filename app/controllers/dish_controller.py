"""DishController — API actions for Dish records."""

from app.controllers.base_controller import BaseController
from app.models.dish import Dish


class DishController(BaseController):
    model = Dish
