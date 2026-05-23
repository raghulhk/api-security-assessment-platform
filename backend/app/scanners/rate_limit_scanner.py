import asyncio
import logging

from app.core.http_client import AsyncHTTPClient

from app.models.finding import SecurityFinding


logger = logging.getLogger(__name__)


class RateLimitScanner:
    def __init__(
        self,
        target_url: str,
        request_count: int = 50
    ):
        self.target_url = target_url

        self.request_count = request_count

        self.client = AsyncHTTPClient()

        self.findings = []

    async def send_request(self):
        try:
            response = await self.client.get(
                self.target_url
            )

            return response.status_code

        except Exception as exc:
            logger.error(
                f"Request failed: {type(exc).__name__} - {exc}"
            )

            return None

    async def scan(self):
        logger.info(
            f"Starting rate limit scan against {self.target_url}"
        )

        tasks = [
            self.send_request()
            for _ in range(self.request_count)
        ]

        responses = await asyncio.gather(
            *tasks
        )

        blocked_requests = responses.count(429)

        successful_requests = responses.count(200)

        if blocked_requests == 0:
            finding = SecurityFinding(
                vulnerability_name=(
                    "Missing Rate Limiting"
                ),
                severity="HIGH",
                risk_score=8,
                endpoint=self.target_url,
                description=(
                    "API did not enforce rate limiting"
                ),
                proof_of_concept=(
                    f"{successful_requests} requests succeeded without blocking"
                ),
                remediation=(
                    "Implement request throttling and rate limiting"
                )
            )

            self.findings.append(
                finding.model_dump()
            )

        await self.client.close()

        return self.findings