from sqlalchemy.ext.asyncio import AsyncSession

from app.database.models import Finding


class FindingService:
    @staticmethod
    async def save_findings(
        db: AsyncSession,
        findings: list
    ):
        for finding in findings:
            db_finding = Finding(
                vulnerability_name=(
                    finding["vulnerability_name"]
                ),
                severity=finding["severity"],
                risk_score=finding["risk_score"],
                endpoint=finding.get("endpoint"),
                description=(
                    finding["description"]
                ),
                proof_of_concept=(
                    finding["proof_of_concept"]
                ),
                remediation=(
                    finding["remediation"]
                )
            )

            db.add(db_finding)

        await db.commit()