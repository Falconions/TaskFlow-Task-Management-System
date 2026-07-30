from django.conf import settings
from django.db import migrations, models
import django.db.models.deletion

class Migration(migrations.Migration):
    initial = True
    dependencies = [migrations.swappable_dependency(settings.AUTH_USER_MODEL)]
    operations = [migrations.CreateModel(name='Task', fields=[
        ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
        ('title', models.CharField(max_length=180)), ('description', models.TextField(blank=True)),
        ('task_date', models.DateField()), ('due_date', models.DateField(blank=True, null=True)),
        ('priority', models.CharField(choices=[('Low','Low'),('Medium','Medium'),('High','High')], default='Medium', max_length=10)),
        ('status', models.CharField(choices=[('Pending','Pending'),('In Progress','In Progress'),('Completed','Completed')], default='Pending', max_length=15)),
        ('category', models.CharField(default='Others', max_length=50)), ('created_at', models.DateTimeField(auto_now_add=True)), ('updated_at', models.DateTimeField(auto_now=True)),
        ('user', models.ForeignKey(on_delete=django.db.models.deletion.CASCADE, related_name='tasks', to=settings.AUTH_USER_MODEL)),
    ], options={'ordering':['-task_date','-created_at']})]
