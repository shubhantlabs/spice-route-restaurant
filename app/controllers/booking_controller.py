"""BookingController — API actions for Booking records."""

from app.controllers.base_controller import BaseController
from app.models.booking import Booking


class BookingController(BaseController):
    model = Booking
