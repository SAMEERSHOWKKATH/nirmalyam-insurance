from django.contrib import admin

from .models import Notification, ServiceRequest

admin.site.register(ServiceRequest)
admin.site.register(Notification)
