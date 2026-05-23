import asyncio

from app.services.scan_orchestrator import (
    ScanOrchestrator
)


async def main():
    orchestrator = ScanOrchestrator(
        "https://petstore3.swagger.io"
    )

    results = await orchestrator.run()

    print(results)


asyncio.run(main())