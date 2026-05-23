import logging
import jwt

from app.models.finding import SecurityFinding


logger = logging.getLogger(__name__)


class JWTScanner:
    def __init__(self, token: str):
        self.token = token

        self.findings = []

    async def scan(self):
        try:
            header = jwt.get_unverified_header(
                self.token
            )

            payload = jwt.decode(
                self.token,
                options={"verify_signature": False}
            )

            logger.info("JWT token decoded")

            self.check_alg_none(header)

            self.check_weak_secret()

            self.check_expiration(payload)

        except Exception as exc:
            logger.error(
                f"JWT scan failed: {exc}"
            )

        return self.findings

    def check_alg_none(self, header):
        algorithm = header.get("alg")

        if algorithm == "none":
            finding = SecurityFinding(
                vulnerability_name=(
                    "JWT alg:none vulnerability"
                ),
                severity="HIGH",
                risk_score=9,
                description=(
                    "JWT accepts unsigned tokens"
                ),
                proof_of_concept=(
                    "Algorithm set to none"
                ),
                remediation=(
                    "Disable alg:none support"
                )
            )

            self.findings.append(
                finding.model_dump()
            )

    def check_weak_secret(self):
        weak_secrets = [
            "secret",
            "password",
            "admin",
            "123456",
            "jwtsecret"
        ]

        for weak in weak_secrets:
            try:
                jwt.decode(
                    self.token,
                    key=weak,
                    algorithms=["HS256"]
                )

                finding = SecurityFinding(
                    vulnerability_name=(
                        "Weak JWT Secret"
                    ),
                    severity="HIGH",
                    risk_score=8,
                    description=(
                        "JWT signed using weak secret"
                    ),
                    proof_of_concept=(
                        f"Token validated with: {weak}"
                    ),
                    remediation=(
                        "Use strong random secret"
                    )
                )

                self.findings.append(
                    finding.model_dump()
                )

                break

            except Exception:
                pass

    def check_expiration(self, payload):
        if "exp" not in payload:
            finding = SecurityFinding(
                vulnerability_name=(
                    "JWT missing expiration"
                ),
                severity="MEDIUM",
                risk_score=6,
                description=(
                    "JWT token lacks expiration"
                ),
                proof_of_concept=(
                    "exp claim missing"
                ),
                remediation=(
                    "Add expiration claim"
                )
            )

            self.findings.append(
                finding.model_dump()
            )