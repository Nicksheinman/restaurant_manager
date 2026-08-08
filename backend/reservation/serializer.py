from rest_framework import serializers
from .models import Table, Reservation

class RestarauntGetSerializer(serializers.ModelSerializer):
    class Meta:
        model = Table

        fields = [
            "id",
            "name",
            "seats",
            "x",
            "y",
            "is_active",
            "table_type",
        ]
        
class CreateReservation(serializers.ModelSerializer):
    class Meta:
        model = Reservation

        fields = [
            "reservation_datetime",
            "duration_minutes",
            "table",
            "guests_count"
        ]        