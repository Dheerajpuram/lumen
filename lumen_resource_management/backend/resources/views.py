from rest_framework import viewsets, status
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from django.db.models import Count, Q
from .models import Location, Device, Alert, UtilizationLog
from .serializers import (
    LocationSerializer, DeviceSerializer, 
    DeviceDetailSerializer, AlertSerializer, UtilizationLogSerializer
)


class LocationViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Location.objects.all()
    serializer_class = LocationSerializer
    
    @action(detail=True, methods=['get'])
    def devices(self, request, pk=None):
        location = self.get_object()
        devices = Device.objects.filter(location=location)
        serializer = DeviceSerializer(devices, many=True)
        return Response(serializer.data)


class DeviceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Device.objects.select_related('location').all()
    serializer_class = DeviceSerializer
    
    def get_serializer_class(self):
        if self.action == 'retrieve':
            return DeviceDetailSerializer
        return DeviceSerializer


class AlertViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Alert.objects.select_related('device').all()
    serializer_class = AlertSerializer


class UtilizationLogViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = UtilizationLog.objects.select_related('device').all()
    serializer_class = UtilizationLogSerializer


# Dashboard statistics view
@api_view(['GET'])
@permission_classes([AllowAny])
def dashboard_stats(request):
    """Get dashboard statistics"""
    stats = {
        'total_devices': Device.objects.count(),
        'active_devices': Device.objects.filter(status='Active').count(),
        'maintenance_devices': Device.objects.filter(status='Maintenance').count(),
        'faulty_devices': Device.objects.filter(status='Faulty').count(),
        'decommissioned_devices': Device.objects.filter(status='Decommissioned').count(),
    }
    return Response(stats)