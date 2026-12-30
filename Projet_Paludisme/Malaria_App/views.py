
from django.shortcuts import render
from .models import MalariaData


def dashboard(request):
    context = {
        'total_observations': MalariaData.objects.count(),
        'total_locations': MalariaData.objects.values('location').distinct().count(),
        'total_years': MalariaData.objects.values('survey_year').distinct().count(),
    }

    return render(request, 'Malaria_App/dashboard.html', context)
