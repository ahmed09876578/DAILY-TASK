from celery import shared_task
from django.core.mail import send_mail
from django.conf import settings
from .models import Task

@shared_task
def send_task_reminder(task_id):
    try:
        task = Task.objects.get(pk=task_id)
    except Task.DoesNotExist:
        return
    if not task.user.email:
        return
    subject = f"Reminder: {task.title}"
    message = f"Hello {task.user.name or task.user.email},\n\nDon't forget your task: {task.title}\nDeadline: {task.deadline}\n\nDescription:\n{task.description}"
    send_mail(subject, message, settings.DEFAULT_FROM_EMAIL, [task.user.email])