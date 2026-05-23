from datetime import datetime

from sqlalchemy import (
    Column,
    Integer,
    String,
    DateTime
)

from app.core.database import Base


class Scan(Base):
    __tablename__ = "scans"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    target_url = Column(
        String,
        nullable=False
    )

    status = Column(
        String,
        default="completed"
    )

    total_findings = Column(
        Integer,
        default=0
    )

    json_report = Column(
        String
    )

    html_report = Column(
        String
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )