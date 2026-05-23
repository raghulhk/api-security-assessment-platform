import asyncio
import jwt

from app.scanners.jwt_scanner import JWTScanner

from app.core.database import AsyncSessionLocal

from app.services.finding_service import (
    FindingService
)


token = jwt.encode(
    {
        "user": "admin"
    },
    key="secret",
    algorithm="HS256"
)


async def main():
    scanner = JWTScanner(token)

    findings = await scanner.scan()

    async with AsyncSessionLocal() as db:
        await FindingService.save_findings(
            db,
            findings
        )

    print("Findings saved successfully")


asyncio.run(main())