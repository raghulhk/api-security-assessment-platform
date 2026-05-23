import asyncio

from app.scanners.sensitive_data_scanner import (
    SensitiveDataScanner
)


async def main():
    scanner = SensitiveDataScanner(
        "https://httpbin.org/html"
    )

    findings = await scanner.scan()

    print(findings)


asyncio.run(main())