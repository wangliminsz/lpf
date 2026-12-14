from django.urls import path

from briefing.views import health

urlpatterns = [path("health", health, name="health")]
