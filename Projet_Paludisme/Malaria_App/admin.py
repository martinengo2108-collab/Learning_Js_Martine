from django.contrib import admin
from .models import MalariaData
from django.shortcuts import render
from .models import MalariaData

@admin.register(MalariaData)
class MalariaDataAdmin(admin.ModelAdmin):
    list_display = (
        'data_id',
        'location',
        'indicator',
        'value',
        'survey_year',
    )

    list_filter = ('survey_year', 'location', 'indicator')
    search_fields = ('location', 'indicator', 'data_id')
    ordering = ('survey_year', 'location')


def dashboard(request):
    context = {
        'total_observations': MalariaData.objects.count(),
        'total_locations': MalariaData.objects.values('location').distinct().count(),
        'total_years': MalariaData.objects.values('survey_year').distinct().count(),
    }

    return render(request, 'Malaria_App/dashboard.html', context)