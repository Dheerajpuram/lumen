from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView
from . import views
from . import auth_views
from . import admin_views

router = DefaultRouter()
router.register(r'locations', views.LocationViewSet)
router.register(r'devices', views.DeviceViewSet)
router.register(r'alerts', views.AlertViewSet)
router.register(r'utilization-logs', views.UtilizationLogViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('dashboard-stats/', views.dashboard_stats, name='dashboard-stats'),
    
    # Authentication endpoints
    path('auth/register/', auth_views.register, name='register'),
    path('auth/login/', auth_views.login, name='login'),
    path('auth/logout/', auth_views.logout, name='logout'),
    path('auth/profile/', auth_views.user_profile, name='user-profile'),
    path('auth/check-admin/', auth_views.check_admin, name='check-admin'),
    path('auth/token/refresh/', TokenRefreshView.as_view(), name='token-refresh'),
    
    # Admin endpoints
    path('admin/dashboard/', admin_views.admin_dashboard, name='admin-dashboard'),
    path('admin/devices/', admin_views.create_device, name='create-device'),
    path('admin/devices/<int:device_id>/', admin_views.update_device, name='update-device'),
    path('admin/devices/<int:device_id>/delete/', admin_views.delete_device, name='delete-device'),
    path('admin/locations/', admin_views.create_location, name='create-location'),
    path('admin/locations/<int:location_id>/', admin_views.update_location, name='update-location'),
    path('admin/locations/<int:location_id>/delete/', admin_views.delete_location, name='delete-location'),
    path('admin/users/', admin_views.list_users, name='list-users'),
    path('admin/users/<int:user_id>/role/', admin_views.update_user_role, name='update-user-role'),
]