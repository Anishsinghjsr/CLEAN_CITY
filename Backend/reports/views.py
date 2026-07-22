from django.shortcuts import render

# Create your views here.
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from complaints.models import Complaint
from employees.models import Employee
from tasks.models import Task
from attendance.models import Attendance


class ReportView(APIView):

    permission_classes = [IsAuthenticated]


    def get(self, request):

        data = {

            "total_complaints": Complaint.objects.count(),

            "pending_complaints": Complaint.objects.filter(
                status="PENDING"
            ).count(),

            "completed_complaints": Complaint.objects.filter(
                status="COMPLETED"
            ).count(),


            "total_employees": Employee.objects.count(),


            "total_tasks": Task.objects.count(),

            "completed_tasks": Task.objects.filter(
                status="COMPLETED"
            ).count(),


            "today_attendance": Attendance.objects.filter(
                status="PRESENT"
            ).count(),

        }


        return Response(data)