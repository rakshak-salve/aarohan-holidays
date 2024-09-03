from django.db import models
from backend.models import package as pakageModel
from backend.models import MinValueValidator
# Create your models here.

class Transaction(models.Model):
    payment_id = models.CharField(max_length=200, verbose_name="Payment ID", blank=True, null=True)
    order_id = models.CharField(max_length=200, verbose_name="Order ID", blank=True, null=True)
    signature = models.CharField(max_length=500, verbose_name="Signature", blank=True, null=True)
    amount = models.IntegerField(verbose_name="Amount")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:
        return f"{self.amount} - {self.created_at.day}/{self.created_at.month}/{self.created_at.year} - {self.payment_id}"
    
class order_details(models.Model):
    name = models.CharField(max_length=50)
    email = models.EmailField(max_length=254)
    phone = models.PositiveIntegerField(validators=[MinValueValidator(0),])
    comment = models.TextField(blank=True,null=True)
    departure = models.DateField(auto_now=False, auto_now_add=False)
    pakage = models.ForeignKey(pakageModel, verbose_name="pakage",blank=False,null=True,on_delete=models.SET_NULL)
    number_of_guests = models.PositiveIntegerField()
    departure_location = models.CharField(max_length=50)
    transaction = models.ForeignKey(Transaction,null=True, on_delete=models.SET_NULL, related_name='orders')

    def __str__(self) -> str:
        return f"{self.name} - {self.phone} - {self.departure} - {self.pakage}"