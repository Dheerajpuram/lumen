from django.core.management.base import BaseCommand
from django.utils import timezone
from datetime import date, timedelta
import random
from django.contrib.auth.models import User
from resources.models import UserProfile, Location, Device, Alert, UtilizationLog


class Command(BaseCommand):
    help = 'Seed the database with sample data'

    def handle(self, *args, **options):
        self.stdout.write('Seeding database with sample data...')
        
        # Clear existing data (except admin user)
        User.objects.exclude(username='admin').delete()
        Location.objects.all().delete()
        Device.objects.all().delete()
        Alert.objects.all().delete()
        UtilizationLog.objects.all().delete()
        
        # Create users
        users_data = [
            {
                'username': 'john_admin',
                'email': 'john.admin@lumen.com',
                'password': 'admin123',
                'first_name': 'John',
                'last_name': 'Admin',
                'role': 'Admin'
            },
            {
                'username': 'sarah_manager',
                'email': 'sarah.manager@lumen.com',
                'password': 'manager123',
                'first_name': 'Sarah',
                'last_name': 'Manager',
                'role': 'Manager'
            },
            {
                'username': 'mike_tech',
                'email': 'mike.tech@lumen.com',
                'password': 'tech123',
                'first_name': 'Mike',
                'last_name': 'Technician',
                'role': 'Technician'
            }
        ]
        
        for user_data in users_data:
            role = user_data.pop('role')
            user = User.objects.create_user(**user_data)
            UserProfile.objects.create(user=user, role=role)
        
        self.stdout.write('Created users')
        
        # Create locations
        locations_data = [
            {
                'name': 'Downtown Data Center',
                'city': 'New York',
                'region': 'NY',
                'latitude': 40.7128,
                'longitude': -74.0060
            },
            {
                'name': 'Silicon Valley Hub',
                'city': 'San Francisco',
                'region': 'CA',
                'latitude': 37.7749,
                'longitude': -122.4194
            },
            {
                'name': 'Chicago Network Center',
                'city': 'Chicago',
                'region': 'IL',
                'latitude': 41.8781,
                'longitude': -87.6298
            }
        ]
        
        locations = []
        for location_data in locations_data:
            location = Location.objects.create(**location_data)
            locations.append(location)
        
        self.stdout.write('Created locations')
        
        # Create devices
        devices_data = [
            {
                'name': 'Core Router NYC-01',
                'type': 'Router',
                'model': 'Cisco ASR1001-X',
                'status': 'Active',
                'purchase_date': date(2022, 1, 15),
                'eol_date': date(2027, 1, 15),
                'location': locations[0],
                'latitude': 40.7128 + random.uniform(-0.01, 0.01),
                'longitude': -74.0060 + random.uniform(-0.01, 0.01)
            },
            {
                'name': 'Distribution Switch NYC-02',
                'type': 'Switch',
                'model': 'Cisco Catalyst 9300',
                'status': 'Active',
                'purchase_date': date(2021, 6, 20),
                'eol_date': date(2026, 6, 20),
                'location': locations[0],
                'latitude': 40.7128 + random.uniform(-0.01, 0.01),
                'longitude': -74.0060 + random.uniform(-0.01, 0.01)
            },
            {
                'name': 'Edge Router SF-01',
                'type': 'Router',
                'model': 'Juniper MX204',
                'status': 'Maintenance',
                'purchase_date': date(2020, 3, 10),
                'eol_date': date(2025, 3, 10),
                'location': locations[1],
                'latitude': 37.7749 + random.uniform(-0.01, 0.01),
                'longitude': -122.4194 + random.uniform(-0.01, 0.01)
            },
            {
                'name': 'Access Switch SF-02',
                'type': 'Switch',
                'model': 'Aruba 6300M',
                'status': 'Faulty',
                'purchase_date': date(2019, 8, 5),
                'eol_date': date(2024, 8, 5),
                'location': locations[1],
                'latitude': 37.7749 + random.uniform(-0.01, 0.01),
                'longitude': -122.4194 + random.uniform(-0.01, 0.01)
            },
            {
                'name': 'Backup Modem CHI-01',
                'type': 'Modem',
                'model': 'Cisco ISR4331',
                'status': 'Active',
                'purchase_date': date(2023, 2, 14),
                'eol_date': date(2028, 2, 14),
                'location': locations[2],
                'latitude': 41.8781 + random.uniform(-0.01, 0.01),
                'longitude': -87.6298 + random.uniform(-0.01, 0.01)
            },
            {
                'name': 'Legacy Router CHI-02',
                'type': 'Router',
                'model': 'Cisco 1941',
                'status': 'Decommissioned',
                'purchase_date': date(2015, 12, 1),
                'eol_date': date(2020, 12, 1),
                'location': locations[2],
                'latitude': 41.8781 + random.uniform(-0.01, 0.01),
                'longitude': -87.6298 + random.uniform(-0.01, 0.01)
            }
        ]
        
        devices = []
        for device_data in devices_data:
            device = Device.objects.create(**device_data)
            devices.append(device)
        
        self.stdout.write('Created devices')
        
        # Create alerts
        alerts_data = [
            {
                'device': devices[2],  # Edge Router SF-01
                'alert_type': 'End-of-Life',
                'status': 'Active'
            },
            {
                'device': devices[3],  # Access Switch SF-02
                'alert_type': 'Low Stock',
                'status': 'Resolved'
            },
            {
                'device': devices[4],  # Backup Modem CHI-01
                'alert_type': 'Low Stock',
                'status': 'Active'
            }
        ]
        
        for alert_data in alerts_data:
            Alert.objects.create(**alert_data)
        
        self.stdout.write('Created alerts')
        
        # Create utilization logs
        base_time = timezone.now() - timedelta(days=30)
        
        for device in devices[:4]:  # Only for active devices
            for i in range(5):  # 5 log entries per device
                log_time = base_time + timedelta(days=i*6, hours=random.randint(0, 23))
                usage = random.randint(20, 95)
                
                UtilizationLog.objects.create(
                    device=device,
                    timestamp=log_time,
                    usage=usage
                )
        
        self.stdout.write('Created utilization logs')
        
        self.stdout.write(
            self.style.SUCCESS('Successfully seeded database with sample data!')
        )