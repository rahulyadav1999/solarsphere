
from fastapi import FastAPI

from app.api.routes.system import router as system_router
from app.core.config import settings


app = FastAPI(
    title=settings.APP_NAME,
    description="Backend services for the SolarSphere platform.",
    version=settings.APP_VERSION,
)

app.include_router(system_router)
