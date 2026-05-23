import asyncio

from app.scanners.security_headers_scanner import (
    SecurityHeadersScanner
)


async def main():
    scanner = SecurityHeadersScanner(
        "https://httpbin.org/get"
    )

    findings = await scanner.scan()

    print(findings)


asyncio.run(main())