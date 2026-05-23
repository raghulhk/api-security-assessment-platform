import logging

import httpx

from app.models.finding import SecurityFinding


logger = logging.getLogger(__name__)


class SecurityHeadersScanner:
    def __init__(self, target_url: str):
        self.target_url = target_url

        self.findings = []

    async def scan(self):
        try:
            async with httpx.AsyncClient(
                timeout=10,
                follow_redirects=True
            ) as client:

                response = await client.get(
                    self.target_url
                )

                headers = response.headers

                logger.info(
                    "Checking security headers"
                )

                self.check_csp(headers)

                self.check_hsts(headers)

                self.check_x_frame(headers)

                self.check_content_type(
                    headers
                )

                self.check_referrer_policy(
                    headers
                )

        except Exception as exc:
            logger.error(
                f"Security headers scan failed: {exc}"
            )

        return self.findings

    def add_finding(
        self,
        name,
        severity,
        risk_score,
        description,
        remediation
    ):
        finding = SecurityFinding(
            vulnerability_name=name,
            severity=severity,
            risk_score=risk_score,
            endpoint=self.target_url,
            description=description,
            proof_of_concept=(
                "Required security header missing"
            ),
            remediation=remediation
        )

        self.findings.append(
            finding.model_dump()
        )

    def check_csp(self, headers):
        if (
            "Content-Security-Policy"
            not in headers
        ):
            self.add_finding(
                name="Missing CSP Header",
                severity="MEDIUM",
                risk_score=6,
                description=(
                    "Content Security Policy "
                    "header missing"
                ),
                remediation=(
                    "Implement Content-Security-Policy"
                )
            )

    def check_hsts(self, headers):
        if (
            "Strict-Transport-Security"
            not in headers
        ):
            self.add_finding(
                name="Missing HSTS Header",
                severity="MEDIUM",
                risk_score=6,
                description=(
                    "HSTS header missing"
                ),
                remediation=(
                    "Add Strict-Transport-Security header"
                )
            )

    def check_x_frame(self, headers):
        if (
            "X-Frame-Options"
            not in headers
        ):
            self.add_finding(
                name="Missing X-Frame-Options",
                severity="LOW",
                risk_score=4,
                description=(
                    "X-Frame-Options header missing"
                ),
                remediation=(
                    "Add X-Frame-Options header"
                )
            )

    def check_content_type(
        self,
        headers
    ):
        if (
            "X-Content-Type-Options"
            not in headers
        ):
            self.add_finding(
                name=(
                    "Missing "
                    "X-Content-Type-Options"
                ),
                severity="LOW",
                risk_score=4,
                description=(
                    "X-Content-Type-Options "
                    "header missing"
                ),
                remediation=(
                    "Add X-Content-Type-Options: nosniff"
                )
            )

    def check_referrer_policy(
        self,
        headers
    ):
        if (
            "Referrer-Policy"
            not in headers
        ):
            self.add_finding(
                name="Missing Referrer-Policy",
                severity="LOW",
                risk_score=4,
                description=(
                    "Referrer-Policy header missing"
                ),
                remediation=(
                    "Add Referrer-Policy header"
                )
            )