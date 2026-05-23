import logging

from app.core.http_client import AsyncHTTPClient


logger = logging.getLogger(__name__)


COMMON_ENDPOINTS = [
    "/api",
    "/api/v1",
    "/api/v2",
    "/api/v3",
    "/docs",
    "/redoc",
    "/openapi.json",
    "/swagger.json",
    "/api/v1/openapi.json",
    "/api/v2/openapi.json",
    "/api/v3/openapi.json",
    "/graphql",
    "/health",
    "/status"
]

class EndpointDiscoveryScanner:
    def __init__(self, base_url: str):
        self.base_url = base_url.rstrip("/")

        self.client = AsyncHTTPClient()

        self.discovered = []

    async def discover(self):
        logger.info(
            f"Starting endpoint discovery for {self.base_url}"
        )

        for path in COMMON_ENDPOINTS:
            url = f"{self.base_url}{path}"

            try:
                response = await self.client.get(url)

                if response.status_code < 400:
                    logger.info(
                        f"Discovered endpoint -> {url}"
                    )

                    self.discovered.append({
                        "path": path,
                        "status_code": response.status_code
                    })

            except Exception as exc:
                logger.error(
                    f"Endpoint scan failed for {url}: {exc}"
                )

        await self.client.close()

        return self.discovered