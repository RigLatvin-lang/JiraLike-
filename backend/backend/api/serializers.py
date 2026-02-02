from rest_framework import serializers
from django.contrib.auth.models import User
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from .models import Project, Issue

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email", "password"]
        extra_kwargs = {"password": {"write_only": True}}

    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user

# Кастомный сериализатор для входа по email
class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        # Добавляем поле email в сериализатор
        self.fields['email'] = serializers.EmailField(required=False)
    
    def validate(self, attrs):
        # Если передан email, находим username по email
        email = attrs.get('email')
        username = attrs.get('username')
        
        if email and not username:
            try:
                user = User.objects.get(email=email)
                attrs['username'] = user.username
                attrs.pop('email', None)
            except User.DoesNotExist:
                raise serializers.ValidationError('No active account found with the given credentials')
        
        return super().validate(attrs)

class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Project
        fields = "__all__"
        extra_kwargs = {"owner": {"read_only": True}}

class IssueSerializer(serializers.ModelSerializer):
    class Meta:
        model = Issue
        fields = "__all__"