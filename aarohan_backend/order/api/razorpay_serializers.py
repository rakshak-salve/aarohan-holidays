from rest_framework import serializers
from ..models import Transaction , order_details


class RazorpayOrderSerializer(serializers.Serializer):
    amount = serializers.IntegerField()
    currency = serializers.CharField()


class TranscationModelSerializer(serializers.ModelSerializer):

    class Meta:
        model = Transaction
        fields = ["amount"]
        # fields = ["payment_id", "order_id", "signature", "amount"]
        
class OrderModelSerializer(serializers.ModelSerializer):
    transaction = TranscationModelSerializer()
    class Meta:
        model = order_details
        fields = "__all__"
        
    def create(self, validated_data):
        transactions_data = validated_data.pop('transaction')
        transaction = Transaction.objects.create(**transactions_data)
        order = order_details.objects.create(**validated_data,transaction =transaction)
        return order
        
