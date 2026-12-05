from django.shortcuts import render
from django.http import HttpResponse
from django.views import View
# Create your views here.
def weather_view(request):
    return HttpResponse("Hello World! This is the weather view.")

class WeatherView(View):
    def get(self, request):
        return HttpResponse("Hello Africa! This is a class-based view.")
    

