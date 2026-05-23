import asyncio

from app.core.http_client import AsyncHTTPClient


async def test():
    client = AsyncHTTPClient()

    response = await client.get(
        "https://httpbin.org/get"
    )

    print(response.status_code)
    print(response.text[:150])

    await client.close()


asyncio.run(test())
