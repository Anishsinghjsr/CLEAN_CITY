from django.shortcuts import render

# Create your views here.
from rest_framework.generics import CreateAPIView

from .models import User
from .serializers import RegisterSerializer


class RegisterView(CreateAPIView):

    queryset = User.objects.all()

    serializer_class = RegisterSerializer