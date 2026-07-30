from django_filters.rest_framework import FilterSet, NumberFilter
from rest_framework import viewsets
from .models import Task
from .serializers import TaskSerializer

class TaskFilter(FilterSet):
    month = NumberFilter(field_name='task_date__month')
    year = NumberFilter(field_name='task_date__year')
    class Meta:
        model = Task
        fields = ['status', 'priority', 'category', 'task_date', 'due_date', 'month', 'year']

class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer
    filterset_class = TaskFilter
    search_fields = ['title', 'description', 'category']
    ordering_fields = ['created_at', 'due_date', 'task_date', 'title', 'priority']
    def get_queryset(self): return Task.objects.filter(user=self.request.user)
    def perform_create(self, serializer): serializer.save(user=self.request.user)
