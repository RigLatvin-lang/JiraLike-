from django.contrib.auth.models import User
from rest_framework import generics, permissions
from rest_framework_simplejwt.views import TokenObtainPairView
from .models import Project, Issue
from .serializers import UserSerializer, ProjectSerializer, IssueSerializer, CustomTokenObtainPairSerializer

# --- УПРАВЛЕНИЕ ПОЛЬЗОВАТЕЛЯМИ ---

class CreateUserView(generics.CreateAPIView):
    """Регистрация нового пользователя"""
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.AllowAny] # Разрешаем всем, так как это регистрация

class CustomTokenObtainPairView(TokenObtainPairView):
    """Вход с использованием email"""
    serializer_class = CustomTokenObtainPairSerializer

# --- УПРАВЛЕНИЕ ПРОЕКТАМИ ---

class ProjectListCreateView(generics.ListCreateAPIView):
    """Получение списка проектов и создание нового"""
    serializer_class = ProjectSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Возвращаем только те проекты, где текущий пользователь — владелец
        return Project.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        # Автоматически назначаем текущего пользователя владельцем проекта
        serializer.save(owner=self.request.user)

# --- УПРАВЛЕНИЕ ЗАДАЧАМИ (ISSUES) ---

class IssueListCreateView(generics.ListCreateAPIView):
    """Получение задач и создание новых"""
    serializer_class = IssueSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Показываем задачи, привязанные к проектам пользователя
        return Issue.objects.filter(project__owner=self.request.user)

class IssueDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Редактирование или удаление конкретной задачи"""
    serializer_class = IssueSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Issue.objects.filter(project__owner=self.request.user)