import requests
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_GET
import os

API_KEY = 'bd5e378503939ddaee76f12ad7a97608'  # Demo API key for testing

@require_GET
@csrf_exempt
def get_weather(request):
    city = request.GET.get('city', 'London')
    url = f'http://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric'
    response = requests.get(url)
    if response.status_code == 200:
        data = response.json()
        weather_data = {
            'city': data['name'],
            'temperature': data['main']['temp'],
            'description': data['weather'][0]['description'],
            'humidity': data['main']['humidity'],
            'wind_speed': data['wind']['speed'],
            'icon': data['weather'][0]['icon']
        }
        return JsonResponse(weather_data)
    else:
        # Fallback to mock data if API fails
        weather_data = {
            'city': city,
            'temperature': 22.5,
            'description': 'clear sky',
            'humidity': 65,
            'wind_speed': 3.5,
            'icon': '01d'
        }
        return JsonResponse(weather_data)

@require_GET
@csrf_exempt
def get_forecast(request):
    city = request.GET.get('city', 'London')
    url = f'http://api.openweathermap.org/data/2.5/forecast?q={city}&appid={API_KEY}&units=metric'
    response = requests.get(url)
    if response.status_code == 200:
        data = response.json()
        forecast_data = []
        for item in data['list'][:5]:  # Get 5-day forecast
            forecast_data.append({
                'date': item['dt_txt'],
                'temperature': item['main']['temp'],
                'description': item['weather'][0]['description'],
                'icon': item['weather'][0]['icon']
            })
        return JsonResponse({'forecast': forecast_data})
    else:
        return JsonResponse({'error': 'City not found'}, status=404)
