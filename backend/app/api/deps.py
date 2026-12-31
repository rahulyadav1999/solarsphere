from collections.abc import Generator
from typing import Annotated
from uuid import UUID

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy import text
from sqlalchemy.orm import Session

from app.core.security import verify_supabase_token
from app.db.session import get_db


bearer_scheme = HTTPBearer(auto_error=False)


def get_current_user(
    credentials: Annotated[
        HTTPAuthorizationCredentials | None,
        Depends(bearer_scheme),
    ],
) -> UUID:
    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    payload = verify_supabase_token(credentials.credentials)

    try:
        return UUID(payload["sub"])
    except (KeyError, ValueError, TypeError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid user identity in token.",
        )


def get_database(
    user_id: Annotated[UUID, Depends(get_current_user)],
) -> Generator[Session, None, None]:
    db_generator = get_db()
    db = next(db_generator)

    try:
        db.execute(text("SET LOCAL ROLE authenticated"))

        db.execute(
            text(
                "SELECT set_config("
                "'request.jwt.claim.sub', :user_id, true)"
            ),
            {"user_id": str(user_id)},
        )

        yield db

        db.commit()

    except Exception:
        db.rollback()
        raise

    finally:
        db_generator.close()