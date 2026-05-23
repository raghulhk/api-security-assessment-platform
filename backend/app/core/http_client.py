import logging
import httpx

from app.config import settings


logger = logging.getLogger(__name__)


class AsyncHTTPClient:
    def __init__(self):
        self.client = httpx.AsyncClient(
            timeout=settings.REQUEST_TIMEOUT,
            follow_redirects=True,
            verify=False
        )

    async def get(
        self,
        url: str,
        headers: dict | None = None
    ):
        try:
            logger.info(f"GET Request -> {url}")

            response = await self.client.get(
                url,
                headers=headers
            )

            logger.info(
                f"Response {response.status_code} -> {url}"
            )

            return response

        except Exception as exc:
            logger.error(f"GET request failed: {exc}")
            raise

    async def post(
        self,
        url: str,
        json: dict | None = None,
        headers: dict | None = None
    ):
        try:
            logger.info(f"POST Request -> {url}")

            response = await self.client.post(
                url,
                json=json,
                headers=headers
            )

            logger.info(
                f"Response {response.status_code} -> {url}"
            )

            return response

        except Exception as exc:
            logger.error(f"POST request failed: {exc}")
            raise

    async def close(self):
        await self.client.aclose()