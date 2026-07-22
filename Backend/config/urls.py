from django.contrib import admin
from django.urls import path, include

from rest_framework.routers import DefaultRouter

from complaints.views import ComplaintViewSet, CategoryListView
from employees.views import EmployeeViewSet
from tasks.views import TaskViewSet
from attendance.views import AttendanceViewSet

from accounts.views import RegisterView

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)



router = DefaultRouter()



router.register(
    'complaints',
    ComplaintViewSet,
    basename='complaints'
)



router.register(
    'employees',
    EmployeeViewSet,
    basename='employees'
)



router.register(
    'tasks',
    TaskViewSet,
    basename='tasks'
)



router.register(
    'attendance',
    AttendanceViewSet,
    basename='attendance'
)




urlpatterns = [


    path(
        'admin/',
        admin.site.urls
    ),



    path(
        'api/',
        include(router.urls)
    ),



    path(
        'api/categories/',
        CategoryListView.as_view(),
        name="categories"
    ),



    path(
        'api/token/',
        TokenObtainPairView.as_view(),
        name='token_obtain_pair'
    ),



    path(
        'api/token/refresh/',
        TokenRefreshView.as_view(),
        name='token_refresh'
    ),



    path(
        'api/register/',
        RegisterView.as_view(),
        name='register'
    ),



    path(
        "api/reports/",
        include("reports.urls")
    ),



    path(
        "api/employee/",
        include("employees.urls")
    ),

    path(
    "api/",
    include("tasks.urls")
),



]