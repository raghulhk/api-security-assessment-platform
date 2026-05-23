import asyncio

from app.utils.openapi_parser import OpenAPIParser


async def main():
    parser = OpenAPIParser(
        "https://petstore3.swagger.io/api/v3/openapi.json"
    )

    endpoints = await parser.parse()

    for endpoint in endpoints[:10]:
        print(endpoint)


asyncio.run(main())
