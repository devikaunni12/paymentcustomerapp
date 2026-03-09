from django.db import models

class Customers(models.Model):
    account_number = models.CharField(max_length=100, unique=True)
    issuedate = models.DateField()
    interestrate = models.FloatField()
    tenure = models.IntegerField()
    emi_due = models.FloatField()

    def __str__(self):
        return self.account_number

class Payment(models.Model):
    STATUS_CHOICES = [
        ('Paid', 'Paid'),
        ('Pending', 'Pending'),
        ('Failed', 'Failed'),
    ]
    customer = models.ForeignKey(Customers, on_delete=models.CASCADE)
    payment_date = models.DateTimeField(auto_now_add=True)
    payment_amount = models.FloatField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Paid')

    def __str__(self):
        return f"{self.customer.account_number} - {self.status}"