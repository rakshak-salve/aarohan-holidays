from rest_framework.response import Response 
from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view
from .serializers import CategorySerializer,GallarySerializer,TestimonialSerializer,PackageSerializer,TrekEventSerializer,SearchSerializer,locationSerializer,siteDataSerializer , contactSerializer , PakageNameSerializer , customizedTourSerializer , OfferedCountrySerializer
from backend.models import *
from backend.models import search as SearchModel
from django.views.decorators.csrf import csrf_exempt
from django.core.paginator import Paginator, EmptyPage, PageNotAnInteger
from .twilioApi import   SendWhatsappMessage
from dotenv import load_dotenv
import os
load_dotenv()
from django.conf import settings
from django.core.mail import send_mail
from django.template.loader import render_to_string
from django.utils.html import strip_tags
import json
from cities_light import models as citiesLightModel

@api_view(['GET'])
def get_home(request):
    pakage = package.objects.order_by("-visits")[0:12]
    testimonials = Testimonials.objects.order_by('-date_added')[0:6]
    testimonials2 = Testimonials.objects.order_by('-date_added')[6:12]
    searches = SearchModel.objects.order_by('-visits')[0:15]
    best_locations = location.objects.order_by('ranking').filter(featured=True)[0:3]
    categorys = category.objects.order_by('-visits')[0:6]
    
    # serializers
    package_serializer  = PackageSerializer(pakage,many = True)
    testimonials_serializer  = TestimonialSerializer(testimonials,many = True) 
    testimonials_serializer2  = TestimonialSerializer(testimonials2,many = True) 
    search_serializer = SearchSerializer(searches,many=True)
    bestLocation_serializer = locationSerializer(best_locations,many = True)
    category_serializer = CategorySerializer(categorys,many = True)
    
    serializer = {
        'search': search_serializer.data,
        'best_locations': bestLocation_serializer.data,
        'packages': package_serializer.data,
        'categorys': category_serializer.data,
        'testimonials': testimonials_serializer.data,
        'testimonials2': testimonials_serializer2.data
    }
    return Response(serializer)


from django.db.models import Count
@api_view(['GET'])
def get_siteData(request):
    siteData = SiteData.objects.order_by('-id')[0:1]
    categorys = category.objects.order_by('-visits')
    destination = location.objects.order_by('-visits')
    pakages = package.objects.all()
    # Get distinct countries and count the number of packages associated with each country (main_location)
    countrys = location.objects.filter(country__isnull=False) \
               .values('country__name') \
               .annotate(package_count=Count('mainLocation'))  # Count based on 'mainLocation'
               
   
    # Filter packages with main_location in India
    indian_packages = package.objects.filter(main_location__country__name="India")

    # Create a dictionary to hold state-wise package count
    state_package_count = {}

    # Loop through the packages and count based on states
    for pak in indian_packages:
        state = pak.main_location.city.region.name  # Assuming city has a 'state' field and state has a 'name'
        if state in state_package_count:
            state_package_count[state] += 1
        else:
            state_package_count[state] = 1

    # serializer
    siteData_serializer = siteDataSerializer(siteData,many=True)
    category_serializer = CategorySerializer(categorys,many = True)
    destination_serializer =  locationSerializer(destination,many = True)
    pakage_serializer =  PakageNameSerializer(pakages,many = True)
   
    # Convert state_package_count to a list of dictionaries for easier serialization
    state_list = [{'state': key, 'package_count': value} for key, value in state_package_count.items()]
    # Normalize countrys to {name, package_count} for frontend
    country_list = [{'name': c['country__name'], 'package_count': c['package_count']} for c in countrys]

    serializer = {
        'categorys': category_serializer.data,
        'siteData': siteData_serializer.data,
        'destination': destination_serializer.data,
        'pakages': pakage_serializer.data,
        'countrys': country_list,
        'states': state_list,
    }
    return Response(serializer)

@api_view(['POST'])  # Change to POST
@csrf_exempt
def newsletter(request):
    mail = request.data.get('email')  # Assuming you're sending data in the request body
    if NewsLetter.objects.filter(email=mail).exists():  # Check if email exists
        return Response({"msg": "You are already subscribed to the newsletter"})
    else:
        new = NewsLetter.objects.create(email=mail)
        new.save()
        return Response({"msg": "Newsletter subscribed!!"})
    
@api_view(['GET'])
def getPakages(request):
    pakage = package.objects.all()
    serializer = PackageSerializer(pakage,many = True)
    return Response(serializer.data)

@api_view(['GET'])
def getPakage(request):
    slug = request.GET.get('slug')
    if slug is not None:
        pakage = get_object_or_404(package, slug=slug)
        serializer = PackageSerializer(pakage)
        return Response(serializer.data)
    else:
        return Response(status=status.HTTP_404_NOT_FOUND)
from rest_framework import status

@api_view(['GET'])
def getGallery(request):
    pakage_id = request.GET.get('pakage_id')
    if pakage_id is not None:
        pakage = get_object_or_404(package, pk=pakage_id)
        gallary = Gallary.objects.filter(Q(photo_location  = pakage.main_location))
    else:
        gallary = Gallary.objects.all()
  
    page_number = request.GET.get('page')
    p = Paginator(gallary,12)
    try:
        page_obj = p.get_page(page_number)
        # Check if the requested page is out of range
        if page_number is not None and int(page_number) > p.num_pages:
            return Response(status=status.HTTP_404_NOT_FOUND)
        
        serializer = GallarySerializer(page_obj,many = True)
        return Response(serializer.data)
    
    except PageNotAnInteger:
        # If page is not an integer, return the first page.
        page_obj = p.page(1)
        serializer = GallarySerializer(page_obj, many=True)
        return Response(serializer.data)
    
    except EmptyPage:
        # If page is out of range, return empty list.
        return Response(status=status.HTTP_404_NOT_FOUND)

from django.db.models import Q
from django.core.exceptions import ObjectDoesNotExist
@api_view(['GET'])
def getSearchResults(request):
    search = request.GET.get('q')
    dataset = package.objects.all()  # Replace YourModel with your actual model name
    
    
    if search:
        filtered_data = dataset.filter(
            Q(heading__contains=search) | 
            Q(main_location__city__search_names__contains=search.replace(" ", "")) |
            Q(main_location__city__name__startswith=search) |
            Q(main_location__city__region__name__startswith=search)|
            Q(category__category__contains=search)
        ).order_by('-visits')          

    
        serializer = PackageSerializer(filtered_data,many = True)
        if not serializer.data:
            return Response({"message": "No packages found for the given criteria"}, status=status.HTTP_404_NOT_FOUND)
        else:
            try:
                search_database = SearchModel.objects.get(search = search)
                search_database.visits = search_database.visits + 1
                search_database.save()
            except ObjectDoesNotExist:
                search_instance = SearchModel()
                search_instance.search = search
                search_instance.visits = 1
                search_instance.save()  
            return Response(serializer.data)
    else:
        return Response({"message": "Request is not valid"}, status=status.HTTP_400_BAD_REQUEST)
        

@api_view(['GET'])
def filter_packages(request):
    category = request.GET.get('categorie')
    location = request.GET.get('destination')
    order = request.GET.get('sortby')
    tour_type = request.GET.get('tour_type')
    country = request.GET.get('country')
    # Filter data according to parameters
    dataset = package.objects.all()  # Replace YourModel with your actual model name
    if category:
        dataset = dataset.filter(Q(category__category__contains = category))

    if location:
        locations = location.split(',')
        query = Q()
        for loc in locations:
            if loc == "":
                pass
            else:
                search_term = loc.strip().replace(" ", "").lower()
                query |= (Q(main_location__city__search_names__contains=search_term) |
                        Q(main_location__city__name__startswith=search_term) |
                        Q(main_location__city__region__name__startswith=search_term)|
                        Q(main_location__city__region__name__contains=search_term))
        dataset = dataset.filter(query).order_by('-visits')
        
    if order:
        sortByValues = {
            "popularity.desc": "-visits",
            "created_at.desc": "-date_added",
            "highprice": "-price__orignal_price",
            "lowprice": "price__orignal_price",
            "highPrice": "-price__orignal_price",
            "lowPrice": "price__orignal_price",
            "duration.asc": "-duration",
            "duration.desc": "duration",
            "upcoming_trips.asc": "-date_added",
            "manual": "-visits",
        }
        order_by_query = sortByValues.get(order)
        if order_by_query:
            dataset = dataset.order_by(order_by_query)
    if tour_type:
        dataset = dataset.filter(Q(tour_type=tour_type))
    if country:
        countries = [c.strip().lower() for c in country.split(",") if c.strip()]
        if countries:
            country_query = Q()
            for c in countries:
                country_query |= Q(main_location__country__name__icontains=c)
            dataset = dataset.filter(country_query)
    serializer = PackageSerializer(dataset,many = True)
    if not serializer.data:
        return Response({"message": "No packages found for the given criteria"}, status=status.HTTP_404_NOT_FOUND)
    return Response(serializer.data)

@api_view(['GET'])
def getTours(request):
    tours = TrekEvent.objects.all()
    serializer = TrekEventSerializer(tours,many = True)
    return Response(serializer.data)

@api_view(['GET'])
def getTestimonials(request):
    testimonials = Testimonials.objects.all()
    serializer = TestimonialSerializer(testimonials,many = True)
    return Response(serializer.data)


@api_view(['POST'])
@csrf_exempt
def create_user_contact(request):
    data = request.data
    print(data)
    serializer = contactSerializer(data=data)
    if serializer.is_valid():
        serializer.save()
        ## sending the automated response to user who submitted contact from
        ## mail = data["Email"]
        ## subject = f'Thanks for contacting us! we will reach you soon.'
        ## html_message = render_to_string(
        ##         'MailTemplates/inquriySaved.html')
        ## plain_message = strip_tags(html_message)
        ## Mail_From = settings.EMAIL_HOST_USER
        ## Mail_To = [mail]
        ## send_mail(subject, plain_message, Mail_From, Mail_To,
        ##               html_message=html_message, fail_silently=True)
        ## sending contacted information to ther owner 
        #whatsapp service
        try:
            message = f"""SomeOne had contacted you. please contact back using following information
Name: {data["FullName"]}
Email: {data["Email"]}
Phone Number: {data["phone_number"]}
Message: {data["Message"]}
whatsapp: https://wa.me/+91{data["phone_number"]}"""
            responseSID = SendWhatsappMessage(message,os.getenv("PersonalNumber"))
            if responseSID==None:
                    raise Exception("Can't send message")
        # sending mail if whatsapp is not working
        except:
            subject = f'Some One had contacted you'
            plain_message = f"""Some One had contacted you from website's contact us page. please contact back using following information
Name: {data["FullName"]}
Email: {data["Email"]}
Phone Number: {data["phone_number"]}
Message: {data["Message"]}
whatsapp: https://wa.me/+91{data["phone_number"]}"""
            Mail_From = settings.EMAIL_HOST_USER
            Mail_To = [os.getenv("Alerts_MAIL_ID") ]
            send_mail(subject, plain_message, Mail_From, Mail_To,
                         fail_silently=True)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@csrf_exempt
def create_user_plan(request):
    data = request.data
    serializer = customizedTourSerializer(data=data)
    
    print(data)
    if serializer.is_valid():
        serializer.save()
#         message = f"""SomeOne Have requested customized tour.contact them back using following information
# ------personal details------
# Name: {data["name"]}
# Email: {data["email"]}
# Phone Number: {data["phone"]}
# whatsapp: https://wa.me/+91{data["phone"]}
# ------Tour Details------
# destination: {data["destination"]}
# duration: {data["duration"]} days
# start date: {data["start_date"]}
# group size: {data["group_size"]}
# tansport type: {data["tansport_type"]}
# tour explain: {data["tour_explain"]}
# """
#         SendWhatsappMessage(message,os.getenv("PersonalNumber"))
        OwnerData={
            "message": f"""SomeOne had requested customized tour.contact them back using following information
------personal details------
Name: {data["name"]}
Email: {data["email"]}
Phone Number: {data["phone"]}
whatsapp: https://wa.me/+91{data["phone"]}
------Tour Details------
destination: {data["destination"]}
duration: {data["duration"]} days
start date: {data["start_date"]}
group size: {data["group_size"]}
tansport type: {data["tansport_type"]}
tour explain: {data["tour_explain"]}
""",
            "subject": "SomeOne had requested customized tour package",
        }
        # sending the automated response to user
        mail = data["email"]
        subject = "We Have Received Your Customized Tour Request!"
        html_message = render_to_string("MailTemplates/Customized_tour.html") #template
        plain_message = strip_tags(html_message)
        Mail_From = settings.EMAIL_HOST_USER
        Mail_To = [mail]
        send_mail(subject, plain_message, Mail_From, Mail_To,
                html_message=html_message, fail_silently=True)
        # sending contacted information to the owner 
        #whatsapp service
        try:
            message = OwnerData['message']
            responseSID = SendWhatsappMessage(message,os.getenv("PersonalNumber"))
            if responseSID == False:
                    raise Exception("Can't send message")
            # sending mail if whatsapp is not working
        except:
            subject = OwnerData['subject']
            plain_message = OwnerData['message']
            Mail_From = settings.EMAIL_HOST_USER
            Mail_To = [os.getenv("Alerts_MAIL_ID") ]
            send_mail(subject, plain_message, Mail_From, Mail_To,
                            fail_silently=True)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    print(serializer.errors)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        
        
# views.py
from django.http import JsonResponse
from cities_light.models import City

def load_cities(request):
    country_id = request.GET.get('country_id')
    if country_id:
        cities = City.objects.filter(country_id=country_id).values('id', 'name')
    else:
        cities = []
    return JsonResponse(list(cities), safe=False)