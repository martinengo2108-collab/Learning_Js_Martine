from django.db import models


class MalariaData(models.Model):
    data_id = models.IntegerField(unique=True)
    location = models.CharField(max_length=150)
    indicator = models.CharField(max_length=200)
    value = models.FloatField()
    precision = models.IntegerField()
    survey_year = models.IntegerField()
    survey_year_label = models.IntegerField()
    survey_id = models.CharField(max_length=100)
    indicator_id = models.CharField(max_length=100)
    indicator_type = models.CharField(max_length=100)
    characteristic_label = models.CharField(max_length=150)
    is_preferred = models.IntegerField()
    survey_type = models.CharField(max_length=100)

    denominator_weighted = models.FloatField(null=True, blank=True)
    denominator_unweighted = models.FloatField(null=True, blank=True)
    ci_low = models.FloatField(null=True, blank=True)
    ci_high = models.FloatField(null=True, blank=True)

    region_id = models.CharField(max_length=100)
    sdrid = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.location} - {self.indicator} ({self.survey_year})"