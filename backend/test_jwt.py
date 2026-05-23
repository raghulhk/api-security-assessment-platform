import asyncio
import jwt

from app.scanners.jwt_scanner import JWTScanner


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

    print(findings)


asyncio.run(main())