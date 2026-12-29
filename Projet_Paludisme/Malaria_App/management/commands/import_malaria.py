
import csv
from pathlib import Path

from django.core.management.base import BaseCommand
from Malaria_App.models import MalariaData


class Command(BaseCommand):
    help = "Importe les données du paludisme depuis le fichier CSV"

    def handle(self, *args, **kwargs):
        csv_path = (
            Path(__file__).resolve().parents[3]
            / "Data_Base"
            / "malaria_prepared.csv"
        )

        with open(csv_path, mode="r", encoding="utf-8-sig") as file:
            reader = csv.DictReader(file)

            records = []

            for row in reader:
                records.append(
                    MalariaData(
                        data_id=int(row["DataId"]),
                        location=row["Location"],
                        indicator=row["Indicator"],
                        value=float(row["Value"]),
                        precision=int(row["Precision"]),
                        survey_year=int(row["SurveyYear"]),
                        survey_year_label=int(row["SurveyYearLabel"]),
                        survey_id=row["SurveyId"],
                        indicator_id=row["IndicatorId"],
                        indicator_type=row["IndicatorType"],
                        characteristic_label=row["CharacteristicLabel"],
                        is_preferred=int(row["IsPreferred"]),
                        survey_type=row["SurveyType"],
                        denominator_weighted=float(row["DenominatorWeighted"]) if row["DenominatorWeighted"] else None,
                        denominator_unweighted=float(row["DenominatorUnweighted"]) if row["DenominatorUnweighted"] else None,
                        ci_low=float(row["CILow"]) if row["CILow"] else None,
                        ci_high=float(row["CIHigh"]) if row["CIHigh"] else None,
                        region_id=row["RegionId"],
                        sdrid=row["SDRID"],
                    )
                )

        MalariaData.objects.bulk_create(records)

        self.stdout.write(
            self.style.SUCCESS(
                f"{len(records)} observations importées avec succès !"
            )
        )
