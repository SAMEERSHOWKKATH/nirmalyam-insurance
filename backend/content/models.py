from django.db import models


class BlogPost(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(unique=True)
    excerpt = models.TextField()
    body = models.TextField()
    category = models.CharField(max_length=100)
    is_published = models.BooleanField(default=True)
    published_at = models.DateField(auto_now_add=True)

    class Meta:
        ordering = ["-published_at"]


class Testimonial(models.Model):
    name = models.CharField(max_length=120)
    role = models.CharField(max_length=120, blank=True)
    quote = models.TextField()
    rating = models.PositiveSmallIntegerField(default=5)
    verified = models.BooleanField(default=True)
    is_published = models.BooleanField(default=True)


class FAQ(models.Model):
    category = models.CharField(max_length=50)
    question = models.CharField(max_length=255)
    answer = models.TextField()
    is_published = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
