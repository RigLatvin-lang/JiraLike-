from django.urls import path
from .views import CreateUserView, ProjectListCreateView, IssueListCreateView, IssueDetailView, CustomTokenObtainPairView
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    # Auth
    path("user/register/", CreateUserView.as_view(), name="register"),
    path("token/", CustomTokenObtainPairView.as_view(), name="get_token"),
    path("token/refresh/", TokenRefreshView.as_view(), name="refresh"),
    
    # Projects
    path("projects/", ProjectListCreateView.as_view(), name="project-list"),
    
    # Issues
    path("issues/", IssueListCreateView.as_view(), name="issue-list"),
    path("issues/<int:pk>/", IssueDetailView.as_view(), name="issue-detail"),
]