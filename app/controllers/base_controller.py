"""Shared controller logic: JSON CRUD responses for any model."""

from flask import jsonify, request


class BaseController:
    """Handles list / show / store / update / destroy for one model."""

    model = None

    @classmethod
    def index(cls):
        return jsonify(cls.model.all())

    @classmethod
    def show(cls, row_id):
        row = cls.model.find(row_id)
        if row is None:
            return jsonify({"message": "Not found"}), 404
        return jsonify(row)

    @classmethod
    def store(cls):
        data = request.get_json(force=True, silent=True) or {}
        return jsonify(cls.model.create(data)), 201

    @classmethod
    def update(cls, row_id):
        data = request.get_json(force=True, silent=True) or {}
        return jsonify(cls.model.update(row_id, data))

    @classmethod
    def destroy(cls, row_id):
        cls.model.delete(row_id)
        return jsonify({"message": "Deleted"})
