from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Text
from sqlalchemy import DateTime

from datetime import datetime

from app.core.database import Base


class Target(Base):
    __tablename__ = "targets"

    id = Column(Integer, primary_key=True, index=True)

    base_url = Column(String, unique=True)

    created_at = Column(DateTime, default=datetime.utcnow)


class Endpoint(Base):
    __tablename__ = "endpoints"

    id = Column(Integer, primary_key=True, index=True)

    path = Column(String)

    method = Column(String)

    status_code = Column(Integer)

class Finding(Base):
    __tablename__ = "findings"

    id = Column(Integer, primary_key=True, index=True)

    vulnerability_name = Column(String)

    severity = Column(String)

    risk_score = Column(Integer)

    endpoint = Column(String, nullable=True)

    description = Column(Text)

    proof_of_concept = Column(Text)

    remediation = Column(Text)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )