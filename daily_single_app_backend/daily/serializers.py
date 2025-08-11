from rest_framework import serializers
from .models import CustomUser, Task

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = CustomUser
        fields = ('id', 'email', 'name', 'password')

    def create(self, validated_data):
        user = CustomUser(email=validated_data['email'], name=validated_data.get('name',''))
        user.set_password(validated_data['password'])
        user.save()
        return user

class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = ('id','title','description','deadline','done','created_at','updated_at')
        read_only_fields = ('id','created_at','updated_at')