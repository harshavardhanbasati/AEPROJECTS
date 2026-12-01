from fastapi import APIRouter

from app.api.routes.enquiries import router as enquiries_router
from app.api.routes.health import router as health_router

api_router = APIRouter()
api_router.include_router(health_router, tags=['health'])
api_router.include_router(enquiries_router, tags=['enquiries'])
