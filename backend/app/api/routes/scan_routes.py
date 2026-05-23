from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.ext.asyncio import AsyncSession

from pydantic import BaseModel

from app.core.database import get_db

from app.orchestrator.scan_engine import (
    ScanEngine
)


router = APIRouter()


class ScanRequest(BaseModel):
    target_url: str


@router.post("/scan/full")
async def full_scan(
    request: ScanRequest,
    db: AsyncSession = Depends(get_db)
):
    engine = ScanEngine(
        target_url=request.target_url,
        db=db
    )

    results = await engine.run_scan()

    return results