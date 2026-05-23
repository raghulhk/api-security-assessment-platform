from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db

from app.database.models import Finding


router = APIRouter()


@router.get("/findings")
async def get_findings(
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Finding)
    )

    findings = result.scalars().all()

    return findings