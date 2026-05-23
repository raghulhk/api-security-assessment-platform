import asyncio

from app.core.database import (
    AsyncSessionLocal
)

from app.orchestrator.scan_engine import (
    ScanEngine
)


async def main():
    async with AsyncSessionLocal() as db:

        engine = ScanEngine(
            target_url="https://httpbin.org/get",
            db=db
        )

        results = await engine.run_scan()

        print(results)


asyncio.run(main())