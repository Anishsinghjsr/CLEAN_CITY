from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from django.utils import timezone

from .models import Task
from .serializers import TaskSerializer



class TaskViewSet(viewsets.ModelViewSet):

    serializer_class = TaskSerializer

    permission_classes = [
        IsAuthenticated
    ]


    def get_queryset(self):

        user = self.request.user


        if hasattr(user, "employee"):
            return Task.objects.filter(
                employee=user.employee
            )


        return Task.objects.all()



    def perform_update(self, serializer):

        task = serializer.save()


        if task.status == "Completed":

            task.completed_at = timezone.now()

            task.save()