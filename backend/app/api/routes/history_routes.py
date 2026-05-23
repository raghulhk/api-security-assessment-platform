from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.ext.asyncio import (
    AsyncSession
)

from app.core.database import get_db

from app.services.scan_service import (
    ScanService
)


router = APIRouter()


@router.get("/scans/history")
async def scan_history(
    db: AsyncSession = Depends(get_db)
):
    scans = await ScanService.get_all_scans(
        db
    )

    return scans