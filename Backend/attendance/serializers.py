from rest_framework import serializers
from .models import Attendance


class AttendanceSerializer(serializers.ModelSerializer):

    employee_name = serializers.CharField(
        source="employee.user.username",
        read_only=True
    )

    employee_id = serializers.CharField(
        source="employee.employee_id",
        read_only=True
    )

    department = serializers.CharField(
        source="employee.department",
        read_only=True
    )

    class Meta:

        model = Attendance

        fields = [

            "id",

            "employee",

            "employee_name",

            "employee_id",

            "department",

            "date",

            "check_in",

            "check_out",

            "status",

            "created_at"

        ]