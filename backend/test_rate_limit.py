import asyncio

from app.scanners.rate_limit_scanner import (
    RateLimitScanner
)


async def main():
    scanner = RateLimitScanner(
        "https://httpbin.org/get",
        request_count=30
    )

    findings = await scanner.scan()

    print(findings)


asyncio.run(main())