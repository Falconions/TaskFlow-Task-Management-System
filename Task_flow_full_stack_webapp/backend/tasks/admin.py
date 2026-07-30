from django.contrib import admin
from .models import Task

@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ('title', 'user', 'task_date', 'due_date', 'priority', 'status', 'category')
    list_filter = ('status', 'priority', 'category')
    search_fields = ('title', 'description', 'user__username')
