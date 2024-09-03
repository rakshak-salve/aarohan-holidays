from django.shortcuts import HttpResponse 
from backend.models import *
from django.shortcuts import get_object_or_404


# Create your views here.
def BaseView(request, *args, **kwargs):
    return HttpResponse("baseView")


