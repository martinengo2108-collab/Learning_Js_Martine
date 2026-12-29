from django.contrib import admin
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