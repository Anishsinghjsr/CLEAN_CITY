from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.generics import ListAPIView

from .models import Complaint, Category
from .serializers import ComplaintSerializer, CategorySerializer


class CategoryListView(ListAPIView):

    queryset = Category.objects.all()

    serializer_class = CategorySerializer


class ComplaintViewSet(viewsets.ModelViewSet):

    serializer_class = ComplaintSerializer

    permission_classes = [IsAuthenticated]

    parser_classes = [MultiPartParser, FormParser]

    def get_queryset(self):

        user = self.request.user

        # Admin
        if user.is_staff:
            return Complaint.objects.all().order_by("-created_at")

        # Normal User
        return Complaint.objects.filter(
            user=user
        ).order_by("-created_at")


    def perform_create(self, serializer):

        serializer.save(
            user=self.request.user
        )


    @action(detail=True, methods=["put"])

    def update_status(self, request, pk=None):

        complaint = self.get_object()

        status_value = request.data.get("status")

        if status_value:

            complaint.status = status_value

            complaint.save()

            return Response({

                "message": "Status Updated Successfully",

                "status": complaint.status

            })

        return Response({

            "error": "Status is required"

        }, status=400)