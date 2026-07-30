from django.conf import settings
from django.db import models

class Task(models.Model):
    class Priority(models.TextChoices): LOW = 'Low'; MEDIUM = 'Medium'; HIGH = 'High'
    class Status(models.TextChoices): PENDING = 'Pending'; IN_PROGRESS = 'In Progress'; COMPLETED = 'Completed'
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='tasks')
    title = models.CharField(max_length=180)
    description = models.TextField(blank=True)
    task_date = models.DateField()
    due_date = models.DateField(null=True, blank=True)
    priority = models.CharField(max_length=10, choices=Priority.choices, default=Priority.MEDIUM)
    status = models.CharField(max_length=15, choices=Status.choices, default=Status.PENDING)
    category = models.CharField(max_length=50, default='Others')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    class Meta: ordering = ['-task_date', '-created_at']
