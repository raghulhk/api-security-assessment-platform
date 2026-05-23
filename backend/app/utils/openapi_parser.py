import logging

from app.core.http_client import AsyncHTTPClient


logger = logging.getLogger(__name__)


class OpenAPIParser:
    def __init__(self, spec_url: str):
        self.spec_url = spec_url

        self.client = AsyncHTTPClient()

    async def parse(self):
        logger.info(
            f"Fetching OpenAPI spec: {self.spec_url}"
        )

        response = await self.client.get(
            self.spec_url
        )

        data = response.json()

        paths = data.get("paths", {})

        discovered = []

        for path, methods in paths.items():
            for method in methods.keys():
                discovered.append({
                    "path": path,
                    "method": method.upper()
                })

        await self.client.close()

        return discovered