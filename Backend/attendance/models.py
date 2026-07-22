from django.db import models

# Create your models here.
from django.db import models
from employees.models import Employee


class Attendance(models.Model):

    STATUS_CHOICES = (
        ('PRESENT', 'Present'),
        ('ABSENT', 'Absent'),
    )


    employee = models.ForeignKey(
        Employee,
        on_delete=models.CASCADE,
        related_name="attendance"
    )


    date = models.DateField(
        auto_now_add=True
    )


    check_in = models.TimeField(
        auto_now_add=True
    )


    check_out = models.TimeField(
        blank=True,
        null=True
    )


    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="PRESENT"
    )


    created_at = models.DateTimeField(
        auto_now_add=True
    )


    def __str__(self):
        return f"{self.employee.employee_id} - {self.date}"