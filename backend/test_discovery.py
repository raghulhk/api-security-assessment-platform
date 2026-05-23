import asyncio

from app.scanners.endpoint_discovery import (
    EndpointDiscoveryScanner
)


async def main():
    scanner = EndpointDiscoveryScanner(
        "https://petstore3.swagger.io"
    )

    results = await scanner.discover()

    print(results)


asyncio.run(main())