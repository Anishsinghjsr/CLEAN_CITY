from rest_framework import serializers

from .models import Complaint, Category


class CategorySerializer(serializers.ModelSerializer):

    class Meta:

        model = Category

        fields = "__all__"


class ComplaintSerializer(serializers.ModelSerializer):

    category_name = serializers.CharField(
        source="category.name",
        read_only=True
    )

    user_name = serializers.CharField(
        source="user.username",
        read_only=True
    )

    class Meta:

        model = Complaint

        fields = [

            "id",

            "user",

            "user_name",

            "category",

            "category_name",

            "title",

            "description",

            "image",

            "before_image",

            "after_image",

            "employee_remark",

            "priority",

            "latitude",

            "longitude",

            "status",

            "created_at",

            "updated_at",

        ]

        read_only_fields = [

            "user",

            "user_name",

            "created_at",

            "updated_at",

            "before_image",

            "after_image",

            "employee_remark",

        ]