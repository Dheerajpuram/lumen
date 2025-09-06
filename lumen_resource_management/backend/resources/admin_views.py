from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import Device, Location, Alert, UtilizationLog, UserProfile
from .serializers import DeviceSerializer, LocationSerializer, AlertSerializer, UtilizationLogSerializer
from .auth_serializers import UserSerializer
from django.contrib.auth.models import User

def is_admin_user(user):
    """Check if user is admin"""
    try:
        profile = UserProfile.objects.get(user=user)
        return profile.role == 'Admin'
    except UserProfile.DoesNotExist:
        return False

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def admin_dashboard(request):
    """Admin dashboard with database overview"""
    if not is_admin_user(request.user):
        return Response({'error': 'Admin access required'}, status=status.HTTP_403_FORBIDDEN)
    
    stats = {
        'total_devices': Device.objects.count(),
        'total_locations': Location.objects.count(),
        'total_alerts': Alert.objects.count(),
        'total_users': User.objects.count(),
        'total_utilization_logs': UtilizationLog.objects.count(),
    }
    return Response(stats)

# Device Management
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_device(request):
    """Create a new device"""
    if not is_admin_user(request.user):
        return Response({'error': 'Admin access required'}, status=status.HTTP_403_FORBIDDEN)
    
    serializer = DeviceSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_device(request, device_id):
    """Update a device"""
    if not is_admin_user(request.user):
        return Response({'error': 'Admin access required'}, status=status.HTTP_403_FORBIDDEN)
    
    device = get_object_or_404(Device, id=device_id)
    serializer = DeviceSerializer(device, data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_device(request, device_id):
    """Delete a device"""
    if not is_admin_user(request.user):
        return Response({'error': 'Admin access required'}, status=status.HTTP_403_FORBIDDEN)
    
    device = get_object_or_404(Device, id=device_id)
    device.delete()
    return Response({'message': 'Device deleted successfully'}, status=status.HTTP_200_OK)

# Location Management
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_location(request):
    """Create a new location"""
    if not is_admin_user(request.user):
        return Response({'error': 'Admin access required'}, status=status.HTTP_403_FORBIDDEN)
    
    serializer = LocationSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_location(request, location_id):
    """Update a location"""
    if not is_admin_user(request.user):
        return Response({'error': 'Admin access required'}, status=status.HTTP_403_FORBIDDEN)
    
    location = get_object_or_404(Location, id=location_id)
    serializer = LocationSerializer(location, data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_location(request, location_id):
    """Delete a location"""
    if not is_admin_user(request.user):
        return Response({'error': 'Admin access required'}, status=status.HTTP_403_FORBIDDEN)
    
    location = get_object_or_404(Location, id=location_id)
    location.delete()
    return Response({'message': 'Location deleted successfully'}, status=status.HTTP_200_OK)

# User Management
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def list_users(request):
    """List all users"""
    if not is_admin_user(request.user):
        return Response({'error': 'Admin access required'}, status=status.HTTP_403_FORBIDDEN)
    
    users = User.objects.all()
    serializer = UserSerializer(users, many=True)
    return Response(serializer.data)

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_user_role(request, user_id):
    """Update user role"""
    if not is_admin_user(request.user):
        return Response({'error': 'Admin access required'}, status=status.HTTP_403_FORBIDDEN)
    
    user = get_object_or_404(User, id=user_id)
    try:
        profile = UserProfile.objects.get(user=user)
        new_role = request.data.get('role')
        if new_role in ['Admin', 'Manager', 'Technician']:
            profile.role = new_role
            profile.save()
            return Response(UserSerializer(user).data)
        else:
            return Response({'error': 'Invalid role'}, status=status.HTTP_400_BAD_REQUEST)
    except UserProfile.DoesNotExist:
        return Response({'error': 'User profile not found'}, status=status.HTTP_404_NOT_FOUND)