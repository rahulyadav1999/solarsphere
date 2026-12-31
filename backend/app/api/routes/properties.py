
from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, status
from sqlalchemy import select
from sqlalchemy.orm import Session
from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Response,
    status,
)

from app.api.deps import get_current_user, get_database
from app.db.models import Property
from app.schemas.property import (
    PropertyCreate,
    PropertyRead,
    PropertyUpdate,
)


router = APIRouter()


@router.get("/", response_model=list[PropertyRead])
def list_properties(
    user_id: Annotated[UUID, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_database)],
):
    statement = (
        select(Property)
        .where(Property.owner_id == user_id)
        .order_by(Property.created_at.desc())
    )

    return db.scalars(statement).all()


@router.post(
    "/",
    response_model=PropertyRead,
    status_code=status.HTTP_201_CREATED,
)
def create_property(
    property_data: PropertyCreate,
    user_id: Annotated[UUID, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_database)],
):
    new_property = Property(
        owner_id=user_id,
        **property_data.model_dump(),
    )

    db.add(new_property)
    db.flush()
    db.refresh(new_property)

    return new_property


@router.get("/{property_id}", response_model=PropertyRead)
def get_property(
    property_id: UUID,
    user_id: Annotated[UUID, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_database)],
):
    statement = select(Property).where(
        Property.id == property_id,
        Property.owner_id == user_id,
    )

    property_record = db.scalar(statement)

    if property_record is None:
        raise HTTPException(
            status_code=404,
            detail="Property not found.",
        )

    return property_record


@router.patch(
    "/{property_id}",
    response_model=PropertyRead,
)
def update_property(
    property_id: UUID,
    property_data: PropertyUpdate,
    user_id: Annotated[UUID, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_database)],
):
    statement = select(Property).where(
        Property.id == property_id,
        Property.owner_id == user_id,
    )

    property_record = db.scalar(statement)

    if property_record is None:
        raise HTTPException(
            status_code=404,
            detail="Property not found.",
        )

    update_data = property_data.model_dump(exclude_unset=True)

    for field, value in update_data.items():
        setattr(property_record, field, value)

    db.flush()
    db.refresh(property_record)

    return property_record


@router.delete(
    "/{property_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_property(
    property_id: UUID,
    user_id: Annotated[UUID, Depends(get_current_user)],
    db: Annotated[Session, Depends(get_database)],
):
    statement = select(Property).where(
        Property.id == property_id,
        Property.owner_id == user_id,
    )

    property_record = db.scalar(statement)

    if property_record is None:
        raise HTTPException(
            status_code=404,
            detail="Property not found.",
        )

    db.delete(property_record)

    return Response(status_code=status.HTTP_204_NO_CONTENT)
