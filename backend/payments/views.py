from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Customers, Payment
from .serializers import CustomerSerializer, PaymentSerializer


@api_view(['GET'])
def get_customers(request):
    customers = Customers.objects.all()
    serializer = CustomerSerializer(customers, many=True)
    return Response(serializer.data)


@api_view(['POST'])
def make_payment(request):
    account_number = request.data.get('account_number')
    amount = request.data.get('payment_amount')
    customer = Customers.objects.filter(account_number=account_number).first()
    if customer:
        payment = Payment.objects.create(
            customer=customer,
            payment_amount=amount,
            status='Paid'
        )
        serializer = PaymentSerializer(payment)
        return Response(serializer.data)

    
    return Response({})

@api_view(['GET'])
def payment_history(request, account_number):
    customer = Customers.objects.filter(account_number=account_number).first()
    if customer:
        payments = Payment.objects.filter(customer=customer)
        serializer = PaymentSerializer(payments, many=True)
        return Response(serializer.data)

    
    return Response([])