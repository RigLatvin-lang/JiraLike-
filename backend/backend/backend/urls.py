from django.contrib import admin # Вот этой строки тебе не хватает
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
]