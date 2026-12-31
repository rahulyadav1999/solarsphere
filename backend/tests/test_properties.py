
from fastapi.testclient import TestClient
from uuid import UUID
from app.main import app

from app.api.deps import get_current_user

from app.main import app


client = TestClient(app)


def test_list_properties_requires_authentication():
    response = client.get("/api/v1/properties/")

    assert response.status_code == 401
    assert response.json() == {
        "detail": "Authentication required."
    }


def test_get_property_requires_authentication():
    response = client.get(
        "/api/v1/properties/b282f64e-b801-46b6-a3c9-cd086d7ef7a6"
    )

    assert response.status_code == 401
    assert response.json() == {
        "detail": "Authentication required."
    }


def test_authenticated_user_can_create_property(client):
    response = client.post(
        "/api/v1/properties/",
        json={
            "name": "Test Home",
            "property_type": "residential",
            "address_line": "25 Test Road",
            "city": "Hyderabad",
            "state": "Telangana",
            "postal_code": "500008",
            "country": "India",
            "latitude": 17.385,
            "longitude": 78.4867,
        },
    )

    assert response.status_code == 201
    assert response.json()["name"] == "Test Home"


def test_authenticated_user_can_list_own_properties(client):
    client.post(
        "/api/v1/properties/",
        json={
            "name": "My Test Home",
            "property_type": "residential",
            "address_line": "25 Test Road",
            "city": "Hyderabad",
            "state": "Telangana",
            "postal_code": "500008",
            "country": "India",
        },
    )

    response = client.get("/api/v1/properties/")

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["name"] == "My Test Home"


def test_user_cannot_access_another_users_property(client):
    create_response = client.post(
        "/api/v1/properties/",
        json={
            "name": "User A Home",
            "property_type": "residential",
            "address_line": "25 Test Road",
            "city": "Hyderabad",
            "state": "Telangana",
            "postal_code": "500008",
            "country": "India",
        },
    )

    assert create_response.status_code == 201

    property_id = create_response.json()["id"]

    # Switch the authenticated identity to User B.
    user_b_id = UUID("22222222-2222-4222-8222-222222222222")

    app.dependency_overrides[get_current_user] = lambda: user_b_id

    response = client.get(
        f"/api/v1/properties/{property_id}"
    )

    assert response.status_code == 404
    assert response.json() == {
        "detail": "Property not found."
    }


def test_authenticated_user_can_update_own_property(client):
    create_response = client.post(
        "/api/v1/properties/",
        json={
            "name": "Original Home",
            "property_type": "residential",
            "address_line": "25 Test Road",
            "city": "Hyderabad",
            "state": "Telangana",
            "postal_code": "500008",
            "country": "India",
        },
    )

    property_id = create_response.json()["id"]

    response = client.patch(
        f"/api/v1/properties/{property_id}",
        json={"name": "Updated Home"},
    )

    assert response.status_code == 200
    assert response.json()["name"] == "Updated Home"


def test_authenticated_user_can_delete_own_property(client):
    create_response = client.post(
        "/api/v1/properties/",
        json={
            "name": "Home To Delete",
            "property_type": "residential",
            "address_line": "25 Test Road",
            "city": "Hyderabad",
            "state": "Telangana",
            "postal_code": "500008",
            "country": "India",
        },
    )

    property_id = create_response.json()["id"]

    delete_response = client.delete(
        f"/api/v1/properties/{property_id}"
    )

    assert delete_response.status_code == 204

    get_response = client.get(
        f"/api/v1/properties/{property_id}"
    )

    assert get_response.status_code == 404
