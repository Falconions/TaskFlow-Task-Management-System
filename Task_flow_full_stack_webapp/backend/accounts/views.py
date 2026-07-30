from django.contrib.auth.models import User
from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import EmailOrUsernameTokenSerializer, RegisterSerializer, UserSerializer

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all(); serializer_class = RegisterSerializer; permission_classes = [permissions.AllowAny]

class LoginView(TokenObtainPairView):
    permission_classes = [permissions.AllowAny]
    serializer_class = EmailOrUsernameTokenSerializer

class ProfileView(generics.RetrieveAPIView):
    serializer_class = UserSerializer
    def get_object(self): return self.request.user

class LogoutView(generics.GenericAPIView):
    def post(self, request): return Response({'detail': 'Logged out successfully.'})
