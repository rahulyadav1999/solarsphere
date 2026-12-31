from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends

from app.api.deps import get_current_user

router = APIRouter()


@router.get("/me")
async def get_authenticated_user(
    user_id: Annotated[UUID, Depends(get_current_user)],
):
    return {
        "authenticated": True,
        "user_id": str(user_id),
    }
