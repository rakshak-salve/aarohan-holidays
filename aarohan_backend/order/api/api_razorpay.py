from rest_framework.views import APIView
from rest_framework import status
from .razorpay_serializers import RazorpayOrderSerializer, TranscationModelSerializer , OrderModelSerializer
from order.api.razorpay.main import RazorpayClient
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from backend.models import package as pakageModel
from django.core.mail import send_mail
from django.template.loader import render_to_string
from django.conf import settings
from django.utils.html import strip_tags
from dotenv import load_dotenv
import os
load_dotenv()
from api.twilioApi import SendWhatsappMessage

rz_client = RazorpayClient()

class RazorpayOrderAPIView(APIView):
    """This API will create an order"""
    
    def post(self, request):
        razorpay_order_serializer = RazorpayOrderSerializer(
            data=request.data
        )
        if razorpay_order_serializer.is_valid():
            order_response = rz_client.create_order(
                amount=razorpay_order_serializer.validated_data.get("amount"),
                currency=razorpay_order_serializer.validated_data.get("currency") or "INR"
            )
            response = {
                "status_code": status.HTTP_201_CREATED,
                "message": "order created",
                "data": order_response
            }
            return Response(response, status=status.HTTP_201_CREATED)
        else:
            response = {
                "status_code": status.HTTP_400_BAD_REQUEST,
                "message": "bad request",
                "error": razorpay_order_serializer.errors
            }
            return Response(response, status=status.HTTP_400_BAD_REQUEST)


class OrderAPIView(APIView):
    """This API will complete order and save the 
    order"""
    
    def post(self, request):
        data = request.data
        order_serializer = OrderModelSerializer(data=request.data)
        print(data)
        if order_serializer.is_valid():
            pakage = get_object_or_404(pakageModel, pk=data.get('pakage'))
            order_serializer.save()
            response = {
                "status_code": status.HTTP_201_CREATED,
                "message": "transaction created"
            }
            mail = request.data.get('email')
            subject = f'Subscribed To Sids BLOG Newsletter!'
            html_message = render_to_string(
                'MailTemplates/inquriySaved.html',{"pakage":pakage})
            plain_message = strip_tags(html_message)
            Mail_From = settings.EMAIL_HOST_USER
            Mail_To = [mail]
            send_mail(subject, plain_message, Mail_From, Mail_To,
                      html_message=html_message, fail_silently=True)
            # if whatsapp service fails send email to owner
            # whatsapp service
            try:
                message = f"""SomeOne has send Inqurie for pakage. contact them back using following information
------personal details------
Name: {data["name"]}
Email: {data["email"]}
Phone Number: {data["phone"]}
whatsapp: https://wa.me/+91{data["phone"]}
    ------Tour Details------
pakage url: {data["pakage_url"]}

departure location: {data["departure_location"]}

departure date: {data["departure"]}

comment (request): {data["comment"]}
    """
                responseSID = SendWhatsappMessage(message,os.getenv("PersonalNumber"))
                if responseSID==None:
                    raise Exception("Can't send message")
            # mail service
            except:
                subject = f'SomeOne has send Inqurie for pakage'
                plain_message = f"""SomeOne has send Inqurie for pakage. contact them back using following information
    ------personal details------
    Name: {data["name"]}
    Email: {data["email"]}
    Phone Number: {data["phone"]}
    whatsapp: https://wa.me/+91{data["phone"]}
    ------Tour Details------
    pakage: {data["pakage_url"]}

    departure location: {data["departure_location"]}

    departure date: {data["departure"]}

    comment (request): {data["comment"]}
    """
                Mail_From = settings.EMAIL_HOST_USER
                Mail_To = [os.getenv("Alerts_MAIL_ID") ]
                send_mail(subject, plain_message, Mail_From, Mail_To,
                         fail_silently=True)
            return Response(response, status=status.HTTP_201_CREATED)
        else:
            response = {
                "status_code": status.HTTP_400_BAD_REQUEST,
                "message": "bad request",
                "error": order_serializer.errors,
            }
            return Response(response, status=status.HTTP_400_BAD_REQUEST)
        
# # order api for razorpay transaction
# class OrderAPIView(APIView):
#     """This API will complete order and save the 
#     order"""
    
#     def post(self, request):
#         order_serializer = OrderModelSerializer(data=request.data)
#         if order_serializer.is_valid():
#             # pakage = get_object_or_404(pakageModel, pk=order_serializer.validated_data.get('pakage'))
#             transaction =  order_serializer.validated_data.get('transaction')
#             try:
#                 rz_client.verify_payment_signature(
#                     razorpay_payment_id = transaction.get("payment_id"),
#                     razorpay_order_id = transaction.get("order_id"),
#                     razorpay_signature = transaction.get("signature")
#                 )
#             except Exception as e:
#                 response = {
#                     "status_code": status.HTTP_402_PAYMENT_REQUIRED,
#                     "message": "signuature not valid created"
#                 }
#                 return Response(response, status=status.HTTP_402_PAYMENT_REQUIRED)
#             order_serializer.save()
#             response = {
#                 "status_code": status.HTTP_201_CREATED,
#                 "message": "transaction created"
#             }
#             return Response(response, status=status.HTTP_201_CREATED)
#         else:
#             response = {
#                 "status_code": status.HTTP_400_BAD_REQUEST,
#                 "message": "bad request",
#                 "error": order_serializer.errors,
#             }
#             return Response(response, status=status.HTTP_400_BAD_REQUEST)