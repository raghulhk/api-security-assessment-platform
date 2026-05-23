import jwt

from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.database import get_db

from app.scanners.jwt_scanner import JWTScanner

from app.services.finding_service import (
    FindingService
)


router = APIRouter()


@router.post("/scan/jwt")
async def scan_jwt(
    token: str,
    db: AsyncSession = Depends(get_db)
):
    scanner = JWTScanner(token)

    findings = await scanner.scan()

    await FindingService.save_findings(
        db,
        findings
    )

    return {
        "findings": findings
    }