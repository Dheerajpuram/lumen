from rest_framework import serializers
from .models import Location, Device, Alert, UtilizationLog


class LocationSerializer(serializers.ModelSerializer):
    devices_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Location
        fields = ['id', 'name', 'city', 'region', 'latitude', 'longitude', 'devices_count']
    
    def get_devices_count(self, obj):
        return obj.device_set.count()


class DeviceSerializer(serializers.ModelSerializer):
    location_name = serializers.CharField(source='location.name', read_only=True)
    location_city = serializers.CharField(source='location.city', read_only=True)
    location_region = serializers.CharField(source='location.region', read_only=True)
    location_latitude = serializers.FloatField(source='location.latitude', read_only=True)
    location_longitude = serializers.FloatField(source='location.longitude', read_only=True)
    
    class Meta:
        model = Device
        fields = [
            'id', 'name', 'type', 'model', 'status', 'purchase_date', 'eol_date',
            'location_id', 'latitude', 'longitude', 'updated_at',
            'location_name', 'location_city', 'location_region', 
            'location_latitude', 'location_longitude'
        ]


class DeviceDetailSerializer(serializers.ModelSerializer):
    location = LocationSerializer(read_only=True)
    
    class Meta:
        model = Device
        fields = [
            'id', 'name', 'type', 'model', 'status', 'purchase_date', 'eol_date',
            'location', 'latitude', 'longitude', 'updated_at'
        ]


class AlertSerializer(serializers.ModelSerializer):
    device_name = serializers.CharField(source='device.name', read_only=True)
    device_type = serializers.CharField(source='device.type', read_only=True)
    
    class Meta:
        model = Alert
        fields = ['id', 'device_id', 'device_name', 'device_type', 'alert_type', 'status', 'created_at']


class UtilizationLogSerializer(serializers.ModelSerializer):
    device_name = serializers.CharField(source='device.name', read_only=True)
    device_type = serializers.CharField(source='device.type', read_only=True)
    
    class Meta:
        model = UtilizationLog
        fields = ['id', 'device_id', 'device_name', 'device_type', 'timestamp', 'usage']