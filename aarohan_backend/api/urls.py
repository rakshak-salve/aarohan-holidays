from django.urls import path,include
from . import views
from backend import views as backend_view

urlpatterns = [
    path('get_home', views.get_home),
    path('get_siteData', views.get_siteData),
    path('add_user_newsletter', views.newsletter),
    path('getPakages', views.getPakages),
    # perticualar package
    path('getPakage', views.getPakage),
    path('get_gallary', views.getGallery),
    path('getTours', views.getTours),
    path('getTestimonials', views.getTestimonials),
    path('search', views.getSearchResults),
    path('filter', views.filter_packages),
    path('create_user_contact', views.create_user_contact),
    path('create_user_plan', views.create_user_plan),
]