from rest_framework import generics, status, viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.decorators import action
from rest_framework.filters import SearchFilter
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.exceptions import TokenError
from .models import User, UserRole
from .permissions import IsAdmin

from .serializers import (
    RegisterSerializer,
    UserProfileSerializer,
    CustomTokenObtainPairSerializer,
    AdminCustomerSerializer
)

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]

class LoginView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer
    permission_classes = [AllowAny]

class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        refresh_token = request.data.get("refresh")

        if not refresh_token:
            return Response(
                {"detail": "Refresh token is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            token = RefreshToken(refresh_token)
            token.blacklist()

            return Response(
                {"detail": "Successfully logged out."},
                status=status.HTTP_205_RESET_CONTENT,
            )

        except TokenError:
            return Response(
                {"detail": "Invalid or expired refresh token."},
                status=status.HTTP_400_BAD_REQUEST,
            )

class CurrentUserView(generics.RetrieveAPIView):
    serializer_class = UserProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user


class AdminCustomerViewSet(viewsets.ModelViewSet):
    """
    Admin-only customer directory.

    Supports:
    - List customers
    - Retrieve customer details
    - Update customer information
    - Activate customer accounts
    - Deactivate customer accounts
    """

    serializer_class = AdminCustomerSerializer
    permission_classes = [IsAdmin]

    filter_backends = [SearchFilter]

    search_fields = [
        "email",
        "first_name",
        "last_name",
        "phone_number",
    ]

    # Prevent PUT and DELETE operations.
    http_method_names = [
        "get",
        "patch",
        "post",
        "head",
        "options",
    ]

    def get_queryset(self):
        return User.objects.filter(
            role=UserRole.CUSTOMER
        ).order_by("email")

    @action(detail=True, methods=["post"])
    def deactivate(self, request, pk=None):

        customer = self.get_object()

        customer.is_active = False

        customer.save(
            update_fields=["is_active"]
        )

        return Response(
            {
                "detail": "Customer account deactivated.",
                "is_active": False,
            },
            status=status.HTTP_200_OK,
        )

    @action(detail=True, methods=["post"])
    def activate(self, request, pk=None):

        customer = self.get_object()

        customer.is_active = True

        customer.save(
            update_fields=["is_active"]
        )

        return Response(
            {
                "detail": "Customer account activated.",
                "is_active": True,
            },
            status=status.HTTP_200_OK,
        )