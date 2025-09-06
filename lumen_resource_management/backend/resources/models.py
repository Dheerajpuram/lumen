from django.db import models
from django.utils import timezone
from django.contrib.auth.models import User as DjangoUser


class UserProfile(models.Model):
    ROLE_CHOICES = [
        ('Admin', 'Admin'),
        ('Manager', 'Manager'),
        ('Technician', 'Technician'),
    ]
    
    user = models.OneToOneField(DjangoUser, on_delete=models.CASCADE)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default='Technician')
    created_at = models.DateTimeField(default=timezone.now)
    
    def __str__(self):
        return f"{self.user.get_full_name()} ({self.role})"


class Location(models.Model):
    id = models.AutoField(primary_key=True)
    name = models.TextField()
    city = models.TextField()
    region = models.TextField()
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    
    def __str__(self):
        return f"{self.name} ({self.city}, {self.region})"


class Device(models.Model):
    TYPE_CHOICES = [
        ('Router', 'Router'),
        ('Switch', 'Switch'),
        ('Modem', 'Modem'),
    ]
    
    STATUS_CHOICES = [
        ('Active', 'Active'),
        ('Maintenance', 'Maintenance'),
        ('Faulty', 'Faulty'),
        ('Decommissioned', 'Decommissioned'),
    ]
    
    id = models.AutoField(primary_key=True)
    name = models.TextField()
    type = models.TextField(choices=TYPE_CHOICES)
    model = models.TextField(null=True, blank=True)
    status = models.TextField(choices=STATUS_CHOICES)
    purchase_date = models.DateField(null=True, blank=True)
    eol_date = models.DateField(null=True, blank=True)
    location = models.ForeignKey(Location, on_delete=models.SET_NULL, null=True, blank=True)
    latitude = models.FloatField(null=True, blank=True)
    longitude = models.FloatField(null=True, blank=True)
    updated_at = models.DateTimeField(default=timezone.now)
    
    def __str__(self):
        return f"{self.name} ({self.type})"


class Alert(models.Model):
    ALERT_TYPE_CHOICES = [
        ('Low Stock', 'Low Stock'),
        ('End-of-Life', 'End-of-Life'),
    ]
    
    STATUS_CHOICES = [
        ('Active', 'Active'),
        ('Resolved', 'Resolved'),
    ]
    
    id = models.AutoField(primary_key=True)
    device = models.ForeignKey(Device, on_delete=models.CASCADE)
    alert_type = models.TextField(choices=ALERT_TYPE_CHOICES)
    status = models.TextField(choices=STATUS_CHOICES)
    created_at = models.DateTimeField(default=timezone.now)
    
    def __str__(self):
        return f"{self.alert_type} - {self.device.name}"


class UtilizationLog(models.Model):
    id = models.AutoField(primary_key=True)
    device = models.ForeignKey(Device, on_delete=models.CASCADE)
    timestamp = models.DateTimeField()
    usage = models.IntegerField()
    
    def __str__(self):
        return f"{self.device.name} - {self.usage}% at {self.timestamp}"