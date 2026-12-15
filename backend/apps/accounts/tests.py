from rest_framework.test import APITestCase
from rest_framework import status

from apps.accounts.models import User


class AuthenticationAPITests(APITestCase):

    def test_customer_registration(self):
        response = self.client.post(
            "/api/auth/register/",
            {
                "email": "newcustomer@test.com",
                "first_name": "Test",
                "last_name": "Customer",
                "password": "StrongPassword123!",
                "password_confirm": "StrongPassword123!",
            },
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED,
        )

        user = User.objects.get(email="newcustomer@test.com")

        self.assertEqual(user.role, "CUSTOMER")
        self.assertNotEqual(
            user.password,
            "StrongPassword123!",
        )

    def test_registration_rejects_mismatched_passwords(self):
        response = self.client.post(
            "/api/auth/register/",
            {
                "email": "another@test.com",
                "password": "StrongPassword123!",
                "password_confirm": "DifferentPassword123!",
            },
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_400_BAD_REQUEST,
        )


class AdminCustomerManagementAPITests(APITestCase):

    def setUp(self):

        self.admin = User.objects.create_superuser(
            email="admin-customer-tests@test.com",
            password="TestPassword123!",
        )

        self.customer = User.objects.create_user(
            email="customer-management@test.com",
            password="TestPassword123!",
            first_name="Test",
            last_name="Customer",
            phone_number="01700000000",
            address="Dhaka",
        )

        self.staff = User.objects.create_user(
            email="staff-customer-tests@test.com",
            password="TestPassword123!",
            role="STAFF",
        )

        self.url = "/api/auth/customers/"

    def test_admin_can_list_customers(self):

        self.client.force_authenticate(
            user=self.admin
        )

        response = self.client.get(self.url)

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        results = response.data.get(
            "results",
            response.data,
        )

        self.assertTrue(
            any(
                row["email"] == self.customer.email
                for row in results
            )
        )

    def test_customer_cannot_access_customer_directory(self):

        self.client.force_authenticate(
            user=self.customer
        )

        response = self.client.get(self.url)

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN,
        )

    def test_staff_cannot_access_customer_directory(self):

        self.client.force_authenticate(
            user=self.staff
        )

        response = self.client.get(self.url)

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN,
        )

    def test_admin_can_search_customers(self):

        self.client.force_authenticate(
            user=self.admin
        )

        response = self.client.get(
            self.url,
            {"search": "customer-management"},
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        results = response.data.get(
            "results",
            response.data,
        )

        self.assertEqual(len(results), 1)

        self.assertEqual(
            results[0]["email"],
            self.customer.email,
        )

    def test_admin_can_edit_customer_profile_fields(self):

        self.client.force_authenticate(
            user=self.admin
        )

        response = self.client.patch(
            f"{self.url}{self.customer.id}/",
            {
                "first_name": "Updated",
                "phone_number": "01811111111",
                "address": "Chattogram",
            },
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        self.customer.refresh_from_db()

        self.assertEqual(
            self.customer.first_name,
            "Updated",
        )

        self.assertEqual(
            self.customer.phone_number,
            "01811111111",
        )

        self.assertEqual(
            self.customer.address,
            "Chattogram",
        )

    def test_customer_role_and_email_are_not_editable(self):

        self.client.force_authenticate(
            user=self.admin
        )

        response = self.client.patch(
            f"{self.url}{self.customer.id}/",
            {
                "email": "changed@test.com",
                "role": "ADMIN",
            },
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        self.customer.refresh_from_db()

        self.assertEqual(
            self.customer.email,
            "customer-management@test.com",
        )

        self.assertEqual(
            self.customer.role,
            "CUSTOMER",
        )

    def test_admin_can_deactivate_and_reactivate_customer(self):

        self.client.force_authenticate(
            user=self.admin
        )

        response = self.client.post(
            f"{self.url}{self.customer.id}/deactivate/"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        self.customer.refresh_from_db()

        self.assertFalse(self.customer.is_active)

        response = self.client.post(
            f"{self.url}{self.customer.id}/activate/"
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_200_OK,
        )

        self.customer.refresh_from_db()

        self.assertTrue(self.customer.is_active)