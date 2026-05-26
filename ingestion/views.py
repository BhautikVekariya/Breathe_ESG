from django.http import JsonResponse, HttpResponse
from django.views.decorators.csrf import csrf_exempt

from .models import (
    Company,
    DataSource,
    EmissionRecord,
    AuditLog
)

import pandas as pd
import csv


def home(request):

    return JsonResponse({
        "message": "Backend Working Successfully"
    })


@csrf_exempt
def upload_csv(request):

    if request.method == 'POST':

        file = request.FILES['file']

        df = pd.read_csv(file)

        company, created = Company.objects.get_or_create(
            name="Demo Company"
        )

        source_type = request.POST.get(
            'source_type',
            'sap'
        )

        source = DataSource.objects.create(
            company=company,
            source_type=source_type,
            uploaded_by='admin'
        )

        for index, row in df.iterrows():

            record = EmissionRecord.objects.create(
                company=company,
                source=source,

                scope=row['scope'],
                category=row['category'],

                activity_value=row['activity_value'],
                activity_unit=row['activity_unit'],

                normalized_value=row['normalized_value'],
                normalized_unit=row['normalized_unit'],

                emission_factor=row['emission_factor'],

                emissions_kg_co2e=row['emissions_kg_co2e'],

                suspicious=row['emissions_kg_co2e'] > 200
            )

            AuditLog.objects.create(
                record=record,
                action=f"Uploaded {source_type} Record"
            )

        return JsonResponse({
            "message": f"{source_type.upper()} CSV Uploaded Successfully"
        })

    return JsonResponse({
        "error": "Invalid Request"
    })


def get_records(request):

    records = EmissionRecord.objects.select_related(
        'source'
    )

    data = []

    for record in records:

        data.append({
            "id": record.id,
            "scope": record.scope,
            "category": record.category,
            "emissions_kg_co2e": record.emissions_kg_co2e,
            "status": record.status,
            "suspicious": record.suspicious,
            "source_type": record.source.source_type
        })

    return JsonResponse(data, safe=False)


@csrf_exempt
def approve_record(request, id):

    try:

        record = EmissionRecord.objects.get(id=id)

        record.status = "approved"

        record.save()

        AuditLog.objects.create(
            record=record,
            action="Approved Record"
        )

        return JsonResponse({
            "message": "Record Approved"
        })

    except EmissionRecord.DoesNotExist:

        return JsonResponse({
            "error": "Record Not Found"
        })


@csrf_exempt
def reject_record(request, id):

    try:

        record = EmissionRecord.objects.get(id=id)

        record.status = "rejected"

        record.save()

        AuditLog.objects.create(
            record=record,
            action="Rejected Record"
        )

        return JsonResponse({
            "message": "Record Rejected"
        })

    except EmissionRecord.DoesNotExist:

        return JsonResponse({
            "error": "Record Not Found"
        })


def get_audit_logs(request):

    logs = AuditLog.objects.all().values()

    return JsonResponse(list(logs), safe=False)


def export_csv(request):

    records = EmissionRecord.objects.select_related(
        'source'
    )

    response = HttpResponse(
        content_type='text/csv'
    )

    response['Content-Disposition'] = (
        'attachment; filename="emission_records.csv"'
    )

    writer = csv.writer(response)

    writer.writerow([
        'ID',
        'Source Type',
        'Scope',
        'Category',
        'Emission',
        'Status',
        'Suspicious'
    ])

    for record in records:

        writer.writerow([
            record.id,
            record.source.source_type,
            record.scope,
            record.category,
            record.emissions_kg_co2e,
            record.status,
            record.suspicious
        ])

    return response