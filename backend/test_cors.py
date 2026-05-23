import asyncio

from app.scanners.cors_scanner import (
    CORSScanner
)


async def main():
    scanner = CORSScanner(
        "https://httpbin.org"
    )

    findings = await scanner.scan()

    print(findings)


asyncio.run(main())
