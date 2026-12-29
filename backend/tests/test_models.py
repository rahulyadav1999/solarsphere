
from app.db.base import Base
from app.db.models import Property


def test_property_table_is_registered():
    assert "properties" in Base.metadata.tables


def test_property_model_has_required_columns():
    expected_columns = {
        "id",
        "owner_id",
        "name",
        "property_type",
        "address_line",
        "city",
        "state",
        "postal_code",
        "country",
        "latitude",
        "longitude",
        "created_at",
        "updated_at",
    }

    actual_columns = set(Property.__table__.columns.keys())

    assert actual_columns == expected_columns
