from django.urls import path
from . import views

urlpatterns = [
    path('function', views.weather_view),
    path('class', views.WeatherView.as_view()),
]