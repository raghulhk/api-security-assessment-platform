import asyncio

from app.scanners.idor_scanner import (
    IDORScanner
)


async def main():
    scanner = IDORScanner(
        "https://jsonplaceholder.typicode.com/users/1"
    )

    findings = await scanner.scan()

    print(findings)


asyncio.run(main())