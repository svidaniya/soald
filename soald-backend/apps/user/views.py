from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView
from .models import User
from .serializers import UserRegisterSerializer


class UserRegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserRegisterSerializer
    permission_classes = [permissions.AllowAny]  # sem auth para cadastrar


class UserLoginView(TokenObtainPairView):
    permission_classes = [permissions.AllowAny]
    # herda tudo do SimpleJWT — retorna access + refresh token


class UserLogoutView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        try:
            refresh_token = request.data["refresh"]
            token = RefreshToken(refresh_token)
            token.blacklist()  # invalida o token
            return Response({"detail": "Logout realizado com sucesso."})
        except Exception:
            return Response({"error": "Token inválido."}, status=400)
