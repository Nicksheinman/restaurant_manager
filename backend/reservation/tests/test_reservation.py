import pytest
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
from rest_framework_simplejwt.tokens import AccessToken

User = get_user_model()

@pytest.fixture()
def user_test(db):
    user=User.objects.create_user(username="user_test", password="1234567", email="nick@test.com")
    return user

@pytest.fixture()
def user_login_test(user_test):
    client=APIClient()
    client.post("/api/auth/login_user/", {'username': "user_test", "password":"1234567"})
    return client



def test_get_restaurant_map(user_test):
    

    access_token = AccessToken.for_user(user_test)


    client = APIClient()

    client.credentials(
        HTTP_AUTHORIZATION=f"Bearer {access_token}"
    )

    response = client.get("/api/reservation/getMap/1/")

    assert response.status_code == 200