from rest_framework import serializers
from .models import Task


class TaskSerializer(serializers.ModelSerializer):

    employee_name = serializers.CharField(
        source="employee.user.username",
        read_only=True
    )

    complaint_title = serializers.CharField(
        source="complaint.title",
        read_only=True
    )


    class Meta:

        model = Task

        fields = [
            "id",
            "complaint",
            "complaint_title",
            "employee",
            "employee_name",
            "status",
            "employee_remark",
            "before_image",
            "after_image",
            "assigned_at",
            "completed_at"
        ]

        read_only_fields = [
            "employee",
            "assigned_at"
        ]