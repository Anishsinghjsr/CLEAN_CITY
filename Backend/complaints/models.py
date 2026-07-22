from django.db import models
from accounts.models import User



class Category(models.Model):

    name = models.CharField(
        max_length=100
    )


    created_at = models.DateTimeField(
        auto_now_add=True
    )


    def __str__(self):

        return self.name





class Complaint(models.Model):


    STATUS_CHOICES = (

        ('PENDING','Pending'),

        ('IN_PROGRESS','In Progress'),

        ('COMPLETED','Completed'),

    )



    user = models.ForeignKey(

        User,

        on_delete=models.CASCADE,

        related_name="complaints"

    )



    category = models.ForeignKey(

        Category,

        on_delete=models.CASCADE,

        null=True,

        blank=True

    )



    title = models.CharField(

        max_length=200

    )



    description = models.TextField()



    # user complaint image

    image = models.ImageField(

        upload_to="complaints/",

        blank=True,

        null=True

    )



    # employee work images

    before_image = models.ImageField(

        upload_to="complaints/before/",

        blank=True,

        null=True

    )


    after_image = models.ImageField(

        upload_to="complaints/after/",

        blank=True,

        null=True

    )



    employee_remark = models.TextField(

        blank=True,

        null=True

    )



    latitude = models.FloatField(

        blank=True,

        null=True

    )



    longitude = models.FloatField(

        blank=True,

        null=True

    )



    status = models.CharField(

        max_length=20,

        choices=STATUS_CHOICES,

        default="PENDING"

    )



    created_at = models.DateTimeField(

        auto_now_add=True

    )



    updated_at = models.DateTimeField(

        auto_now=True

    )



    def __str__(self):

        return self.title