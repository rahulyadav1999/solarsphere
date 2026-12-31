
from functools import lru_cache

import jwt

from fastapi import HTTPException, status
from jwt import PyJWKClient, PyJWTError

from app.core.config import settings


@lru_cache
def get_jwks_client() -> PyJWKClient:
    jwks_url = (
        f"{settings.SUPABASE_URL.rstrip('/')}"
        "/auth/v1/.well-known/jwks.json"
    )

    return PyJWKClient(
        jwks_url,
        headers={
            "apikey": settings.SUPABASE_PUBLISHABLE_KEY,
        },
    )


def verify_supabase_token(token: str) -> dict:
    try:
        signing_key = get_jwks_client().get_signing_key_from_jwt(token)

        expected_issuer = (
            f"{settings.SUPABASE_URL.rstrip('/')}/auth/v1"
        )

        payload = jwt.decode(
            token,
            signing_key.key,
            algorithms=["ES256"],
            audience="authenticated",
            issuer=expected_issuer,
            options={
                "require": ["exp", "sub", "aud", "iss"],
            },
        )

        if payload.get("role") != "authenticated":
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authentication role.",
            )

        return payload

    except HTTPException:
        raise

    except PyJWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired authentication token.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    except Exception:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Unable to verify authentication token.",
        )
