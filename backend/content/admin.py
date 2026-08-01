from django.contrib import admin

from .models import FAQ, BlogPost, Testimonial

admin.site.register(BlogPost)
admin.site.register(Testimonial)
admin.site.register(FAQ)
