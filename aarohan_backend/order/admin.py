from django.contrib import admin
from .models import Transaction,order_details

def register_hidden_models(*model_names):
    for m in model_names:
        ma = type(
            str(m)+'Admin',
            (admin.ModelAdmin,),
            {
                'get_model_perms': lambda self, request: {}
            })
        admin.site.register(m, ma)
        
register_hidden_models(Transaction)

from import_export import resources
from import_export.admin import ImportExportModelAdmin

class order_detailsAdmin(ImportExportModelAdmin,admin.ModelAdmin):
    pass

admin.site.register(order_details, order_detailsAdmin)  