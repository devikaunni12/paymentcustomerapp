from django.urls import path
from . import views

urlpatterns = [
    path('customers/', views.get_customers, name='get_customers'),
    path('payments/', views.make_payment, name='make_payment'),
    path('payments/<str:account_number>/', views.payment_history, name='payment_history'),
]