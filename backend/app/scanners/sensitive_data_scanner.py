import re
import logging

from app.core.http_client import AsyncHTTPClient

from app.models.finding import SecurityFinding


logger = logging.getLogger(__name__)


class SensitiveDataScanner:
    def __init__(self, target_url: str):
        self.target_url = target_url

        self.client = AsyncHTTPClient()

        self.findings = []

        self.patterns = {
            "Email Address": r"[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+",

            "JWT Token": r"eyJ[a-zA-Z0-9_-]+\.[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+",

            "API Key": r"(?i)(api[_-]?key|secret|token)[\"']?\s*[:=]\s*[\"'][a-zA-Z0-9_\-]{8,}",

            "Password Disclosure": r"(?i)password[\"']?\s*[:=]\s*[\"'][^\"']+",

            "Stack Trace": r"Traceback \(most recent call last\)",

            "SQL Error": r"SQL syntax.*MySQL"
        }

    async def scan(self):
        try:
            response = await self.client.get(
                self.target_url
            )

            content = response.text

            for name, pattern in self.patterns.items():
                matches = re.findall(
                    pattern,
                    content
                )

                if matches:
                    finding = SecurityFinding(
                        vulnerability_name=(
                            f"Sensitive Data Exposure: {name}"
                        ),
                        severity="HIGH",
                        risk_score=8,
                        endpoint=self.target_url,
                        description=(
                            f"Potential sensitive data exposure detected: {name}"
                        ),
                        proof_of_concept=(
                            str(matches[:3])
                        ),
                        remediation=(
                            "Remove sensitive data from API responses"
                        )
                    )

                    self.findings.append(
                        finding.model_dump()
                    )

        except Exception as exc:
            logger.error(
                f"Sensitive data scan failed: {type(exc).__name__} - {exc}"
            )

        await self.client.close()

        return self.findings