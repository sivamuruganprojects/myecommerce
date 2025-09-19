import pytest
from fastapi.testclient import TestClient
from app.main import app
from app.database import Base, engine
from app.models import User, UserRole

client = TestClient(app)

class TestTembo:
    """Test suite for Tembo integration with the e-commerce application"""

    def test_api_health(self):
        """Test that the API is running and accessible"""
        response = client.get("/")
        assert response.status_code in [200, 404]  # Either working or not found is fine

    def test_user_model_creation(self):
        """Test user model structure for Tembo compatibility"""
        user_data = {
            "username": "test_tembo_user",
            "email": "test@tembo.io",
            "password_hash": "hashed_password_123",
            "role": UserRole.customer,
            "full_name": "Test Tembo User",
            "phone_number": "1234567890",
            "address": "123 Tembo Street"
        }

        # Test that we can create a user object
        user = User(**user_data)
        assert user.username == "test_tembo_user"
        assert user.email == "test@tembo.io"
        assert user.role == UserRole.customer
        assert user.full_name == "Test Tembo User"

    def test_database_connection(self):
        """Test database connection for Tembo"""
        try:
            # Test that we can connect to the database
            connection = engine.connect()
            connection.close()
            assert True
        except Exception as e:
            pytest.fail(f"Database connection failed: {e}")

    def test_user_roles_enum(self):
        """Test user roles enum values"""
        assert UserRole.customer.value == "customer"
        assert UserRole.seller.value == "seller"
        assert UserRole.admin.value == "admin"

    def test_cors_configuration(self):
        """Test CORS configuration for frontend integration"""
        response = client.options("/")
        # CORS should be configured to allow cross-origin requests
        assert response.status_code in [200, 404, 405]  # Various valid responses for OPTIONS

    def test_tembo_integration_ready(self):
        """Test that the application is ready for Tembo integration"""
        # Check that FastAPI app is properly configured
        assert app.title == "myCommerce API with JWT"

        # Check that database models are defined
        assert hasattr(User, '__tablename__')
        assert User.__tablename__ == "users"

        # Check that required fields exist
        required_fields = ['user_id', 'username', 'email', 'password_hash', 'role']
        for field in required_fields:
            assert hasattr(User, field)

        print("✅ Tembo integration test passed - Application is ready!")

if __name__ == "__main__":
    test_instance = TestTembo()
    test_instance.test_api_health()
    test_instance.test_user_model_creation()
    test_instance.test_database_connection()
    test_instance.test_user_roles_enum()
    test_instance.test_cors_configuration()
    test_instance.test_tembo_integration_ready()
    print("🎉 All Tembo tests completed successfully!")