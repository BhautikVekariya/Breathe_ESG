from django.urls import path

from .views import (
    home,
    upload_csv,
    get_records,
    approve_record,
    reject_record,
    get_audit_logs,
    export_csv
)

urlpatterns = [
    path('', home),

    path('upload/', upload_csv),

    path('records/', get_records),

    path('approve/<int:id>/', approve_record),

    path('reject/<int:id>/', reject_record),

    path('audit-logs/', get_audit_logs),

    path('export/', export_csv),
]