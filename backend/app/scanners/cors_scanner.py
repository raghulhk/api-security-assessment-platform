import logging

from app.core.http_client import AsyncHTTPClient

from app.models.finding import SecurityFinding


logger = logging.getLogger(__name__)


class CORSScanner:
    def __init__(self, target_url: str):
        self.target_url = target_url

        self.client = AsyncHTTPClient()

        self.findings = []

    async def scan(self):
        try:
            response = await self.client.get(
                self.target_url
            )

            headers = response.headers

            allow_origin = headers.get(
                "Access-Control-Allow-Origin"
            )

            allow_credentials = headers.get(
                "Access-Control-Allow-Credentials"
            )

            self.check_wildcard_origin(
                allow_origin
            )

            self.check_dangerous_credentials(
                allow_origin,
                allow_credentials
            )

        except Exception as exc:
            logger.error(
                f"CORS scan failed: {exc}"
            )

        await self.client.close()

        return self.findings

    def check_wildcard_origin(
        self,
        allow_origin
    ):
        if allow_origin == "*":
            finding = SecurityFinding(
                vulnerability_name=(
                    "Wildcard CORS Policy"
                ),
                severity="MEDIUM",
                risk_score=6,
                description=(
                    "CORS allows all origins"
                ),
                proof_of_concept=(
                    "Access-Control-Allow-Origin: *"
                ),
                remediation=(
                    "Restrict allowed origins"
                )
            )

            self.findings.append(
                finding.model_dump()
            )

    def check_dangerous_credentials(
        self,
        allow_origin,
        allow_credentials
    ):
        if (
            allow_origin == "*"
            and allow_credentials == "true"
        ):
            finding = SecurityFinding(
                vulnerability_name=(
                    "Dangerous CORS Credentials Policy"
                ),
                severity="HIGH",
                risk_score=8,
                description=(
                    "Wildcard origin with credentials enabled"
                ),
                proof_of_concept=(
                    "Credentials allowed for all origins"
                ),
                remediation=(
                    "Disable wildcard origins when using credentials"
                )
            )

            self.findings.append(
                finding.model_dump()
            )