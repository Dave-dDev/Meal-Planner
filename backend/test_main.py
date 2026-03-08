from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}

def test_generate_meals():
    response = client.post("/api/generate_meals", json={"preferences": {"diet": "vegetarian"}})
    assert response.status_code == 200
    data = response.json()
    assert "weeklyPlan" in data
    assert len(data["weeklyPlan"]) == 2
