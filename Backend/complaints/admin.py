

# Register your models here.
from django.contrib import admin

from .models import Complaint, Category


admin.site.register(Complaint)

admin.site.register(Category)