from django.contrib.auth.models import User
from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class RegisterSerializer(serializers.ModelSerializer):
    full_name = serializers.CharField(write_only=True, required=True)
    password = serializers.CharField(write_only=True, min_length=8)
    confirm_password = serializers.CharField(write_only=True, required=True)
    class Meta:
        model = User
        fields = ('full_name', 'username', 'email', 'password', 'confirm_password')
    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists(): raise serializers.ValidationError('An account already uses this email.')
        return value
    def validate(self, attrs):
        if attrs['password'] != attrs['confirm_password']: raise serializers.ValidationError({'confirm_password': 'Passwords do not match.'})
        return attrs
    def create(self, data):
        name = data.pop('full_name'); data.pop('confirm_password')
        user = User.objects.create_user(username=data['username'], email=data['email'], password=data['password'])
        user.first_name = name; user.save(update_fields=['first_name'])
        return user

class UserSerializer(serializers.ModelSerializer):
    full_name = serializers.CharField(source='first_name')
    class Meta:
        model = User
        fields = ('id', 'full_name', 'username', 'email', 'date_joined')

class EmailOrUsernameTokenSerializer(TokenObtainPairSerializer):
    """Accept either a username or the account email in the login field."""
    def validate(self, attrs):
        identifier = attrs.get(self.username_field, '')
        if '@' in identifier:
            try:
                attrs[self.username_field] = User.objects.get(email__iexact=identifier).username
            except User.DoesNotExist:
                pass
        return super().validate(attrs)
