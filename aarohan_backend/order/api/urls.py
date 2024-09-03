from django.urls import path
from .api_razorpay import RazorpayOrderAPIView, OrderAPIView

urlpatterns = [
    path("create/", 
        RazorpayOrderAPIView.as_view(), 
        name="razorpay-create-order-api"
    ),
    path("complete/", 
        OrderAPIView.as_view(), 
        name="razorpay-complete-order-api"
    ),
]