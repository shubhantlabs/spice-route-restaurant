"""Dish model — one row of the dishes table."""

from app.models.base import BaseModel


class Dish(BaseModel):
    table = "dishes"
    fields = ['name', 'category', 'price', 'description']
