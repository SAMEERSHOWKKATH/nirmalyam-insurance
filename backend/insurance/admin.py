from django.contrib import admin

from .models import Appointment, Claim, Document, Lead, Payment, Policy, SupportTicket

admin.site.register(Policy)
admin.site.register(Claim)
admin.site.register(Lead)
admin.site.register(Payment)
admin.site.register(Document)
admin.site.register(SupportTicket)
admin.site.register(Appointment)
