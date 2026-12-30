
from django.shortcuts import render
from collections import defaultdict
from .models import MalariaData


def dashboard(request):

    total_observations = MalariaData.objects.count()

    total_locations = (
        MalariaData.objects
        .values('location')
        .distinct()
        .count()
    )

    total_years = (
        MalariaData.objects
        .values('survey_year')
        .distinct()
        .count()
    )

    prevalence_data = MalariaData.objects.filter(
        indicator='Malaria prevalence according to RDT'
    ).order_by('location', 'survey_year')

    chart_data = defaultdict(dict)

    for row in prevalence_data.values(
        'location',
        'survey_year',
        'value'
    ):
        chart_data[row['location']][str(row['survey_year'])] = row['value']

    context = {
        'total_observations': total_observations,
        'total_locations': total_locations,
        'total_years': total_years,
        'chart_data': dict(chart_data),
    }

    return render(request, 'Malaria_app/index.html', context)
