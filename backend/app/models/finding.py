from pydantic import BaseModel
from datetime import datetime


class SecurityFinding(BaseModel):
    vulnerability_name: str

    severity: str

    risk_score: int

    endpoint: str | None = None

    description: str

    proof_of_concept: str

    remediation: str

    created_at: datetime = datetime.utcnow()