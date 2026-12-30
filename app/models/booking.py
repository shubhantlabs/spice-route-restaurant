"""Booking model — one row of the bookings table."""

from app.models.base import BaseModel


class Booking(BaseModel):
    table = "bookings"
    fields = ['name', 'phone', 'date', 'time', 'guests']
