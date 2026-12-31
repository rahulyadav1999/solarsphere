from fastapi import FastAPI

from app.api.routes.system import router as system_router
from app.api.routes.properties import router as properties_router
from app.api.routes.auth import router as auth_router
from app.core.config import settings

app = FastAPI(
    title=settings.APP_NAME,
    description="Backend services for the SolarSphere platform.",
    version=settings.APP_VERSION,
)

app.include_router(system_router)

app.include_router(
    auth_router,
    prefix=f"{settings.API_V1_PREFIX}/auth",
    tags=["Authentication"],
)

app.include_router(
    properties_router,
    prefix=f"{settings.API_V1_PREFIX}/properties",
    tags=["Properties"],
)