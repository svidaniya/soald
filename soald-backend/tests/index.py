import time
import unittest

import requests


BASE_URL = "http://127.0.0.1:8000"


class AuthApiTests(unittest.TestCase):
    def setUp(self):
        timestamp = int(time.time())
        self.user = {
            "username": f"teste_{timestamp}",
            "email": f"teste_{timestamp}@email.com",
            "password": "123456",
        }

    def test_auth_flow(self):
        register_response = requests.post(
            f"{BASE_URL}/auth/register/",
            json=self.user,
            timeout=10,
        )
        self.assertEqual(register_response.status_code, 201)

        duplicate_response = requests.post(
            f"{BASE_URL}/auth/register/",
            json=self.user,
            timeout=10,
        )
        self.assertEqual(duplicate_response.status_code, 400)

        login_response = requests.post(
            f"{BASE_URL}/auth/login/",
            json={
                "username": self.user["username"],
                "password": self.user["password"],
            },
            timeout=10,
        )
        self.assertEqual(login_response.status_code, 200)

        tokens = login_response.json()
        self.assertIn("access", tokens)
        self.assertIn("refresh", tokens)

        refresh_response = requests.post(
            f"{BASE_URL}/auth/refresh/",
            json={"refresh": tokens["refresh"]},
            timeout=10,
        )
        self.assertEqual(refresh_response.status_code, 200)
        self.assertIn("access", refresh_response.json())

        logout_response = requests.post(
            f"{BASE_URL}/auth/logout/",
            json={"refresh": tokens["refresh"]},
            headers={"Authorization": f"Bearer {tokens['access']}"},
            timeout=10,
        )
        self.assertEqual(logout_response.status_code, 200)

        invalid_login_response = requests.post(
            f"{BASE_URL}/auth/login/",
            json={
                "username": self.user["username"],
                "password": "senha_errada",
            },
            timeout=10,
        )
        self.assertEqual(invalid_login_response.status_code, 401)


if __name__ == "__main__":
    unittest.main(verbosity=2)
