from django.db import models
from complaints.models import Complaint
from employees.models import Employee


class Task(models.Model):

    STATUS_CHOICES = (
        ("Assigned", "Assigned"),
        ("In Progress", "In Progress"),
        ("Completed", "Completed"),
    )


    complaint = models.OneToOneField(
        Complaint,
        on_delete=models.CASCADE
    )

    employee = models.ForeignKey(
        Employee,
        on_delete=models.CASCADE
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="Assigned"
    )

    employee_remark = models.TextField(
        blank=True,
        null=True
    )

    before_image = models.ImageField(
        upload_to="tasks/before/",
        blank=True,
        null=True
    )

    after_image = models.ImageField(
        upload_to="tasks/after/",
        blank=True,
        null=True
    )

    assigned_at = models.DateTimeField(
        auto_now_add=True
    )

    completed_at = models.DateTimeField(
        blank=True,
        null=True
    )


    def __str__(self):
        return f"{self.complaint.title} - {self.employee.user.username}"