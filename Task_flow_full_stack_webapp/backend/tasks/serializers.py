from rest_framework import serializers
from .models import Task
class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = ('id', 'title', 'description', 'task_date', 'due_date', 'priority', 'status', 'category', 'created_at', 'updated_at')
        read_only_fields = ('id', 'created_at', 'updated_at')
