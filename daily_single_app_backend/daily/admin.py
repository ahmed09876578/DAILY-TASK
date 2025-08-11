from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser, Task

@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):
    model = CustomUser
    list_display = ('email','name','is_staff','is_active')
    search_fields = ('email','name')
    ordering = ('email',)

@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ('title','user','done','deadline','created_at')
    search_fields = ('title','user__email')